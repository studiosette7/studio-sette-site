// ============================================================
// Studio Sette OS — Edge Function "prospeccao"
// Busca negócios via OpenStreetMap (Nominatim + Overpass) — 100% GRÁTIS,
// sem chave de API. Detecta quem não tem site (ou tem site fraco) e pontua.
//
// Deploy:  npx supabase functions deploy prospeccao
// (não precisa de nenhum segredo/chave)
// ============================================================

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const UA = "StudioSetteOS/1.0 (prospeccao)";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// nicho (pt-BR) -> tags do OpenStreetMap
const MAP: Record<string, [string, string][]> = {
  restaurante: [["amenity", "restaurant"]],
  lanchonete: [["amenity", "fast_food"]],
  hamburgueria: [["amenity", "fast_food"]],
  pizzaria: [["amenity", "restaurant"]],
  cafe: [["amenity", "cafe"]],
  cafeteria: [["amenity", "cafe"]],
  bar: [["amenity", "bar"], ["amenity", "pub"]],
  padaria: [["shop", "bakery"]],
  estetica: [["shop", "beauty"]],
  beleza: [["shop", "beauty"]],
  salao: [["shop", "hairdresser"]],
  cabeleireiro: [["shop", "hairdresser"]],
  barbearia: [["shop", "hairdresser"]],
  academia: [["leisure", "fitness_centre"]],
  pilates: [["leisure", "fitness_centre"]],
  advocacia: [["office", "lawyer"]],
  advogado: [["office", "lawyer"]],
  dentista: [["amenity", "dentist"]],
  odontologia: [["amenity", "dentist"]],
  clinica: [["amenity", "clinic"]],
  farmacia: [["amenity", "pharmacy"]],
  petshop: [["shop", "pet"]],
  pet: [["shop", "pet"]],
  mercado: [["shop", "supermarket"], ["shop", "convenience"]],
  mercearia: [["shop", "convenience"]],
  roupa: [["shop", "clothes"]],
  moda: [["shop", "clothes"]],
  boutique: [["shop", "clothes"]],
  oficina: [["shop", "car_repair"]],
  mecanica: [["shop", "car_repair"]],
  imobiliaria: [["office", "estate_agent"]],
  imovel: [["office", "estate_agent"]],
  hotel: [["tourism", "hotel"]],
  pousada: [["tourism", "guest_house"]],
};

function normal(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ erro: "Método não permitido" }, 405);

  // Exige usuário logado no CRM
  const sb = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: req.headers.get("Authorization") || "" } } },
  );
  const { data: userData, error: userErr } = await sb.auth.getUser();
  if (userErr || !userData?.user) return json({ erro: "Não autorizado. Faça login no CRM." }, 401);

  let body: any;
  try { body = await req.json(); } catch { return json({ erro: "Corpo inválido." }, 400); }
  const nichoRaw = String(body?.nicho || "").trim();
  const cidade = String(body?.cidade || "").trim();
  if (!nichoRaw || !cidade) return json({ erro: "Informe nicho e cidade." }, 400);

  // 1) Geocodifica a cidade (Nominatim) -> bounding box
  let bbox: string;
  try {
    const nu = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(cidade + ", Brasil")}`;
    const nr = await fetch(nu, { headers: { "User-Agent": UA } });
    const nd = await nr.json();
    if (!nd?.length) return json({ erro: `Cidade "${cidade}" não encontrada no mapa.` }, 404);
    const b = nd[0].boundingbox; // [south, north, west, east]
    bbox = `${b[0]},${b[2]},${b[1]},${b[3]}`; // Overpass: south,west,north,east
  } catch (e) {
    return json({ erro: "Falha ao localizar a cidade.", detalhe: String(e) }, 502);
  }

  // 2) Monta a query Overpass
  const nichoN = normal(nichoRaw).replace(/s$/, ""); // singular simples
  let tags = MAP[nichoN] || MAP[normal(nichoRaw)] || [];
  let partes = "";
  for (const [k, v] of tags) {
    partes += `node["${k}"="${v}"](${bbox});way["${k}"="${v}"](${bbox});`;
  }
  // Fallback por nome (para nichos fora do dicionário)
  const rx = nichoRaw.replace(/[.*+?^${}()|[\]\\]/g, "");
  partes += `node["name"~"${rx}",i]["amenity"](${bbox});`;
  partes += `node["name"~"${rx}",i]["shop"](${bbox});`;
  partes += `node["name"~"${rx}",i]["office"](${bbox});`;

  const query = `[out:json][timeout:25];(${partes});out center tags 80;`;

  // 3) Consulta o Overpass
  let elementos: any[] = [];
  try {
    const or = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded", "User-Agent": UA },
      body: "data=" + encodeURIComponent(query),
    });
    if (!or.ok) {
      const detalhe = await or.text();
      return json({ erro: `Erro no OpenStreetMap (${or.status}).`, detalhe }, 502);
    }
    const od = await or.json();
    elementos = od.elements || [];
  } catch (e) {
    return json({ erro: "Falha ao consultar o OpenStreetMap.", detalhe: String(e) }, 502);
  }

  // 4) Normaliza, avalia site e pontua
  const vistos = new Set<string>();
  const brutos = elementos.filter((el) => {
    const nome = el.tags?.name;
    if (!nome) return false;
    const chave = normal(nome);
    if (vistos.has(chave)) return false;
    vistos.add(chave);
    return true;
  });

  const resultados = await Promise.all(
    brutos.map(async (el) => {
      const t = el.tags || {};
      const website = t.website || t["contact:website"] || t.url || "";
      const telefone = t.phone || t["contact:phone"] || t["contact:mobile"] || "";
      const endereco = [t["addr:street"], t["addr:housenumber"], t["addr:suburb"], t["addr:city"]]
        .filter(Boolean).join(", ");

      let site: "sem" | "ruim" | "ok" = "sem";
      let motivo = "sem site — oportunidade quente";
      if (website) {
        const av = await avaliarSite(website);
        site = av.nivel;
        motivo = av.motivo;
      }

      let score = site === "sem" ? 90 : site === "ruim" ? 70 : 35;

      return {
        nome: t.name,
        endereco,
        telefone,
        whatsapp: telefone ? "https://wa.me/55" + telefone.replace(/\D/g, "") : "",
        website,
        site,
        motivo,
        nota: null,
        avaliacoes: 0,
        score,
      };
    }),
  );

  resultados.sort((a, b) => b.score - a.score);
  return json({ resultados, total: resultados.length });
});

// Checagem leve de qualidade do site (timeout curto).
async function avaliarSite(url: string): Promise<{ nivel: "ruim" | "ok"; motivo: string }> {
  try {
    const u = url.startsWith("http") ? url : "https://" + url;
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 4000);
    const r = await fetch(u, { signal: ctrl.signal, redirect: "follow" });
    clearTimeout(t);
    if (!r.ok) return { nivel: "ruim", motivo: `site fora do ar (HTTP ${r.status})` };
    const https = u.toLowerCase().startsWith("https");
    const html = (await r.text()).slice(0, 30000).toLowerCase();
    const problemas: string[] = [];
    if (!https) problemas.push("sem HTTPS");
    if (!html.includes('name="viewport"')) problemas.push("não responsivo (mobile)");
    if (html.replace(/<[^>]+>/g, "").trim().length < 400) problemas.push("conteúdo mínimo");
    if (problemas.length) return { nivel: "ruim", motivo: "site fraco: " + problemas.join(", ") };
    return { nivel: "ok", motivo: "site parece atual" };
  } catch {
    return { nivel: "ruim", motivo: "site não carregou" };
  }
}

function json(obj: unknown, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...CORS, "content-type": "application/json" },
  });
}
