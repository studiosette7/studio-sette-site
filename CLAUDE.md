# Studio Sette OS — contexto do projeto

Agência de marketing e fotografia em São Caetano do Sul.
WhatsApp `5511954324201` · Instagram `@_studiosette`

## Como rodar
```bash
python3 -m http.server 5500 --bind 127.0.0.1
# site:       http://127.0.0.1:5500/index.html
# plataforma: http://127.0.0.1:5500/plataforma.html
```

## Regras do projeto (importantes)
1. **Custo zero.** Só serviços com tier gratuito **sem cartão**. IA = Groq. Mapas = OpenStreetMap. Banco = Supabase free. Nunca propor API paga sem avisar.
2. **Tudo roda no navegador.** Sem servidor, sem build, sem deploy de função. O cliente não usa terminal.
3. **Identidade é do Studio Sette** (escuro/rust). O RLA Systems (heroic-phoenix-098b89.netlify.app) é referência de **organização e funcionalidade** — nunca de cores/CSS/marca.
4. **Não inventar capacidade.** Se algo exige servidor/API paga, dizer na conversa **e na tela**.
5. **Sempre versionar assets** ao mexer em css/js: `platform.css?v=N`, `plataforma.js?v=N`. O cliente recarrega sem hard-refresh.

## Arquivos
| Arquivo | Papel |
|---|---|
| `index.html` `styles.css` `script.js` | Site público + captura de lead → Supabase |
| `plataforma.html` `platform.css` `plataforma.js` | **A plataforma** (tudo acontece aqui) |
| `config-ia.js` | Fallback da chave Groq (`window.GROQ_API_KEY`). Preferir a chave salva em **Admin** (localStorage). |
| `supabase-config.js` | URL + anon key do Supabase (públicas por design) |
| `*.sql` | Schema e policies — rodar no SQL Editor (web) |
| `supabase/functions/` | Edge Functions **não usadas** (versão backend futura) |

## Arquitetura de dados
- **Leads** → Supabase (tabela `leads`, RLS: anon só INSERT com `status='novo'`; authenticated lê/edita/apaga/insere)
- **Todo o resto** → `localStorage` com prefixo `sette:` (clientes, projetos, tarefas, eventos, financeiro, orcamentos, equipe, arquivos, criativos, automacoes, prompts, conversas, config, favs, ia_log)

## IA
- `chamarIA(agenteKey, dados)` → personas (followup, conteudo, orcamento, atendimento, prospeccao)
- `chatIA(mensagens)` → conversa livre (Studio Sette Home)
- Chave: `chaveIA()` = `cfg.groq_key` (Admin) → fallback `window.GROQ_API_KEY`
- Modelo: `modeloIA()` = `cfg.modelo` → default `llama-3.3-70b-versatile`
- Cada chamada bem-sucedida chama `registrarUsoIA()` (KPI "Ações da IA")

## Sidebar (ordem definida pelo cliente)
Home → **Favoritos** (estrela) → Operação (Tarefas, WhatsApp, Agenda, Clientes, Arquivos) → Criação (Criativos, Automações, Prompts, Agentes) → Gestão (Equipe, Prospecção, CRM, Orçamentos, Projetos, Analytics, Financeiro, Tráfego Pago) → Sistema (Admin).
Sem Fiscal. Dashboard/Marketing/Central de IA foram removidos da sidebar (funções órfãs no código).

## Bloqueado sem servidor + API paga
WhatsApp espelhado/automático · Instagram/Meta posting · Google Calendar/Drive · agentes que buscam Google/Pinterest · RAG de documentos.
As telas de **WhatsApp** e **Admin** já explicam isso ao usuário.

## Pendências
- Rodar `supabase-auth-insert.sql` no SQL Editor (libera "+ CRM" da Prospecção)
- Migrar localStorage → Supabase (multi-dispositivo)
- Equipe com login por colaborador (via Supabase Auth)
- **Projeto sem git** = sem backup nem histórico
