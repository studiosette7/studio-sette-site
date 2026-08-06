# Ativar Agentes + Prospecção — Studio Sette OS (versão GRÁTIS, sem terminal)

Tudo roda **direto no navegador**. Sem deploy, sem CLI, sem terminal.
Custo: **R$ 0**.

---

## Passo único — colar a chave grátis do Groq
1. Acesse **https://console.groq.com/keys** → crie a conta grátis → **Create API Key**
2. Copie a chave (`gsk_...`) — é **grátis** e **não pede cartão**
3. Abra o arquivo **`config-ia.js`** (na pasta do site) e cole entre as aspas:
   ```js
   window.GROQ_API_KEY = 'gsk_...cole-aqui';
   ```
4. Salve. Recarregue a plataforma (Cmd+Shift+R).

Pronto: **Agentes IA → Testar agente → Gerar** já funciona. ✅

---

## Prospecção — já funciona (sem nada a configurar)
Usa o **OpenStreetMap** (grátis, sem chave). Vá em **Prospecção** → nicho + cidade → **Buscar oportunidades**.
A "Abordagem IA" de cada negócio usa a mesma chave do Gemini acima.

**Só o botão "+ CRM"** (enviar prospecto pro funil) precisa de 1 ajuste único no banco:
- Abra o **SQL Editor** do Supabase (no navegador) → cole o conteúdo de `supabase-auth-insert.sql` → **Run**.

---

## Sobre segurança da chave (importante e honesto)
A chave do Gemini fica visível no código do site. Como é **gratuita e sem cartão**,
**não há risco de gasto** — no pior caso, alguém usaria sua cota grátis do dia.

Para blindar (opcional, recomendado quando publicar o site):
1. No **https://aistudio.google.com/app/apikey**, clique na chave → **Edit**
2. Em *Application restrictions* → **HTTP referrers** → adicione o domínio do seu site
   (ex: `seudominio.com.br/*`). Assim a chave só funciona a partir do seu site.

---

## Limites do tier gratuito
- **Gemini free**: ~15 gerações/minuto + limite diário (centenas/dia). Sobra pro dia a dia.
- **OpenStreetMap**: uso justo, grátis. Tem menos negócios cadastrados que o Google —
  mas os que aparecem **sem site** são leads quentes de verdade.

## Observação
Como roda no navegador, não dá pra buscar cada site e avaliar a qualidade (trava por
segurança do navegador — CORS). Então a prospecção marca **"sem site" (quente)** ou
**"tem site"**. Detectar "site fraco" exigiria o backend (Edge Function) — dá pra
adicionar depois, se quiser.

> As Edge Functions em `supabase/functions/` ficam guardadas caso um dia você
> queira a versão com backend (Claude ou avaliação de sites). Não são necessárias agora.
