# Studio Sette OS

Site público e plataforma interna do **Studio Sette** — agência de marketing e fotografia em São Caetano do Sul.

🔗 [@_studiosette](https://instagram.com/_studiosette) · WhatsApp (11) 95432-4201

---

## O que é

Dois produtos no mesmo repositório:

| | |
|---|---|
| **Site público** (`index.html`) | Vitrine da agência + formulário de captação de leads |
| **Plataforma** (`plataforma.html`) | O sistema operacional da agência: CRM, tarefas, agenda, financeiro, orçamentos, criativos e agentes de IA |

Tudo roda **no navegador**. Sem build, sem servidor, sem deploy de função — basta abrir os arquivos.

## Como rodar

```bash
python3 -m http.server 5500 --bind 127.0.0.1
```

- Site: http://127.0.0.1:5500/index.html
- Plataforma: http://127.0.0.1:5500/plataforma.html

## Estrutura

| Arquivo | Papel |
|---|---|
| `index.html` `styles.css` `script.js` | Site público + captura de lead |
| `plataforma.html` `platform.css` `plataforma.js` | A plataforma completa |
| `crm.html` `crm.css` `crm.js` | CRM standalone |
| `config-ia.js` | Fallback da chave Groq — **sempre vazio no repositório** |
| `supabase-config.js` | URL + anon key do Supabase (públicas por design, protegidas por RLS) |
| `*.sql` | Schema e policies — rodar no SQL Editor do Supabase |
| `site-publicado/` | Cópia estática do que vai ao ar |
| `supabase/functions/` | Edge Functions não utilizadas (versão backend futura) |

## Onde os dados moram

- **Leads** → Supabase (tabela `leads`, com Row Level Security)
- **Todo o resto** → `localStorage` do navegador, prefixo `sette:`

Consequência: os dados da plataforma vivem em **um** navegador. Migrar para o Supabase é a pendência principal.

## IA

Usa a [Groq](https://console.groq.com/keys) (gratuita, sem cartão), modelo `llama-3.3-70b-versatile` por padrão.

A chave **não fica no código**. Cole em *Plataforma → Admin → Chave do Groq* — ela é salva apenas no `localStorage` do seu navegador.

> ⚠️ Nunca comite uma chave em `config-ia.js`. Este repositório é público.

## Princípios do projeto

1. **Custo zero.** Só serviços com tier gratuito sem cartão de crédito.
2. **Tudo no navegador.** Nada exige terminal para o uso do dia a dia.
3. **Não inventar capacidade.** O que precisa de servidor ou API paga é dito na conversa *e na tela*.

## O que não funciona sem servidor

WhatsApp automático · publicação no Instagram/Meta · Google Calendar e Drive · agentes que buscam no Google ou Pinterest · RAG de documentos.

As telas de **WhatsApp** e **Admin** já explicam essas limitações ao usuário.
