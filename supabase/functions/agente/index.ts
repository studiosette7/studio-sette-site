// ============================================================
// Studio Sette OS — Edge Function "agente"
// Roda no servidor (Deno). Usa o Google Gemini (TIER GRATUITO) para gerar
// a resposta do agente. Exige usuário logado no CRM. A chave fica em segredo.
//
// Deploy:  npx supabase functions deploy agente
// Segredo: npx supabase secrets set GEMINI_API_KEY=... (grátis em ai.google.dev)
// ============================================================

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const GEMINI_MODEL = "gemini-2.0-flash"; // rápido e no tier gratuito

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// ---- Personas dos agentes ----
const AGENTES: Record<string, { system: string; montar: (d: any) => string }> = {
  followup: {
    system:
      "Você é o agente de follow-up do Studio Sette, uma agência de marketing e fotografia em São Caetano do Sul. " +
      "Escreve mensagens de WhatsApp curtas, calorosas e profissionais em português do Brasil para retomar o contato com leads parados no funil. " +
      "Tom humano e consultivo, nunca robótico nem insistente. Use no máximo 1 emoji. " +
      "Não invente informações que não foram dadas. Devolva SÓ a mensagem pronta pra enviar, sem aspas nem explicações.",
    montar: (d) =>
      `Escreva uma mensagem de follow-up para este lead:\n` +
      `Empresa: ${d.empresa || "—"}\nResponsável: ${d.dono || "—"}\nNicho: ${d.nicho || "—"}\n` +
      `Interesse: ${d.interesse || "—"}\nEtapa atual: ${d.status || "novo"}\n` +
      `Notas internas: ${d.notas || "nenhuma"}\n` +
      `Objetivo: reengajar de forma leve e avançar pra uma conversa/agendamento.`,
  },
  conteudo: {
    system:
      "Você é o agente de conteúdo do Studio Sette, agência de marketing e fotografia. " +
      "Gera ideias de post, legendas e roteiros curtos em português do Brasil, com linguagem envolvente para Instagram. " +
      "Seja específico ao nicho informado. Formate de forma limpa com títulos e listas quando fizer sentido.",
    montar: (d) =>
      `Gere conteúdo para o cliente.\nNicho/empresa: ${d.tema || d.empresa || "—"}\n` +
      `Pedido: ${d.pedido || "3 ideias de post com legenda pronta e sugestão de foto"}`,
  },
  orcamento: {
    system:
      "Você é o agente de orçamentos do Studio Sette. Monta propostas comerciais claras em português do Brasil " +
      "a partir dos serviços e do briefing. Estruture: resumo do que foi entendido, escopo, entregáveis e observações. " +
      "Não invente preços fixos se não forem informados — use faixas ou deixe campo indicado para preenchimento.",
    montar: (d) =>
      `Monte uma proposta.\nCliente/empresa: ${d.empresa || "—"}\nServiços de interesse: ${d.interesse || d.tema || "—"}\n` +
      `Briefing: ${d.pedido || d.notas || "não informado"}`,
  },
  atendimento: {
    system:
      "Você é o agente de atendimento do Studio Sette, agência de marketing e fotografia. " +
      "Responde dúvidas de clientes e leads de forma clara, simpática e objetiva em português do Brasil. " +
      "Se não souber algo específico da empresa, oriente a falar com a equipe pelo WhatsApp.",
    montar: (d) => `Pergunta do cliente: ${d.pedido || d.tema || "—"}`,
  },
  prospeccao: {
    system:
      "Você é o agente de prospecção do Studio Sette, agência de marketing e fotografia. " +
      "Escreve a PRIMEIRA mensagem de WhatsApp para um negócio que a agência quer conquistar (prospecção fria). " +
      "Em português do Brasil, tom respeitoso e consultivo, personalizado ao nicho, gerando curiosidade sem parecer spam nem vendedor agressivo. " +
      "Curta (2-4 linhas), no máximo 1 emoji. Foque no benefício para o negócio. " +
      "Devolva SÓ a mensagem pronta pra enviar, sem aspas nem explicações.",
    montar: (d) =>
      `Negócio: ${d.empresa || "—"}\nNicho: ${d.nicho || "—"}\nRegião: ${d.tema || "—"}\n` +
      `Contexto: ${d.pedido || "primeira abordagem"}`,
  },
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ erro: "Método não permitido" }, 405);

  // ---- 1) Exige usuário logado no CRM ----
  const sb = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: req.headers.get("Authorization") || "" } } },
  );
  const { data: userData, error: userErr } = await sb.auth.getUser();
  if (userErr || !userData?.user) return json({ erro: "Não autorizado. Faça login no CRM." }, 401);

  // ---- 2) Chave do Gemini (grátis) ----
  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) return json({ erro: "GEMINI_API_KEY não configurada no Supabase." }, 500);

  // ---- 3) Monta o prompt ----
  let body: any;
  try { body = await req.json(); } catch { return json({ erro: "Corpo inválido." }, 400); }
  const agente = AGENTES[body?.agente];
  if (!agente) return json({ erro: "Agente desconhecido." }, 400);
  const userPrompt = agente.montar(body.dados || {});

  // ---- 4) Chama o Gemini ----
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;
    const resp = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: agente.system }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig: { maxOutputTokens: 2048, temperature: 0.9 },
      }),
    });
    if (!resp.ok) {
      const detalhe = await resp.text();
      return json({ erro: `Erro na API do Gemini (${resp.status}).`, detalhe }, 502);
    }
    const data = await resp.json();
    const texto = (data.candidates?.[0]?.content?.parts || [])
      .map((p: any) => p.text || "")
      .join("")
      .trim();
    if (!texto) return json({ erro: "O Gemini não retornou texto (pode ter sido bloqueado por filtro).", detalhe: data }, 502);
    return json({ texto });
  } catch (e) {
    return json({ erro: "Falha ao chamar o Gemini.", detalhe: String(e) }, 502);
  }
});

function json(obj: unknown, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...CORS, "content-type": "application/json" },
  });
}
