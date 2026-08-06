/* ============================================================
   STUDIO SETTE OS — plataforma de gestão da agência
   Leads = Supabase | demais módulos = localStorage (migrar depois)
   ============================================================ */
(function () {
  'use strict';

  var PHONE = '5511954324201';

  /* ---------- ícones (paths SVG) ---------- */
  var IC = {
    dash:    '<path d="M4 13h6V4H4zM14 20h6v-9h-6zM14 8h6V4h-6zM4 20h6v-4H4z"/>',
    leads:   '<circle cx="9" cy="8" r="3.2"/><path d="M4 20c0-3 2.2-5 5-5s5 2 5 5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M15.5 15c2 .2 3.5 1.8 3.5 4.2"/>',
    clientes:'<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3-6 7-6s7 2.4 7 6"/>',
    projetos:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    tarefas: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 12 3 3 5-6"/>',
    agenda:  '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    financ:  '<path d="M3 7h18v10H3z"/><circle cx="12" cy="12" r="2.5"/><path d="M7 12h.01M17 12h.01"/>',
    agentes: '<rect x="5" y="8" width="14" height="10" rx="2"/><path d="M12 8V4M9 4h6M9 13h.01M15 13h.01M9.5 16h5"/>',
    prospec: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/><path d="M11 8v6M8 11h6"/>',
    orcamento:'<path d="M9 3h7l4 4v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M16 3v4h4"/><path d="M13 10v8M11 12h3a1.5 1.5 0 0 1 0 3h-2a1.5 1.5 0 0 0 0 3h3"/>',
    equipe:  '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 2.7-5 6-5s6 2 6 5"/><circle cx="17.5" cy="9" r="2.3"/><path d="M16 15.2c2.3.3 4 2 4 4.8"/>',
    arquivos:'<path d="M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z"/><path d="M13 3v6h6"/><path d="M9 13h6M9 17h4"/>',
    analytics:'<path d="M4 19V5M4 19h16"/><rect x="7" y="11" width="3" height="6"/><rect x="12" y="7" width="3" height="10"/><rect x="17" y="14" width="3" height="3"/>',
    config:  '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
    marketing:'<path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M16.5 9.5a4 4 0 0 1 0 5"/><path d="M19 7a8 8 0 0 1 0 10"/>',
    criativos:'<path d="m10 3 1.6 4L15.5 8.5 11.6 10 10 14l-1.6-4L4.5 8.5 8.4 7z"/><path d="M17.5 13.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
    automacoes:'<rect x="3" y="4" width="8" height="6" rx="1.5"/><rect x="13" y="14" width="8" height="6" rx="1.5"/><path d="M11 7h6a2 2 0 0 1 2 2v3"/><path d="M13 17H7a2 2 0 0 1-2-2v-3"/>',
    centralia:'<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.3-.6L3 21l1.8-4.6A8.3 8.3 0 0 1 3.6 11.5C3.6 6.8 7.7 3 12.3 3S21 6.8 21 11.5z"/><circle cx="9" cy="11.5" r=".9"/><circle cx="12.5" cy="11.5" r=".9"/><circle cx="16" cy="11.5" r=".9"/>',
    prompts: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    trend:   '<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
    whatsapp:'<path d="M4 12a8 8 0 1 1 3 6.2L4 20l1.8-3A8 8 0 0 1 4 12Z"/><path d="M9 10c0 3 2 5 5 5M9 10h1.5l.8 2-1 .8M14 15v-1.5l2-.8.8 1"/>',
    trafego: '<path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="4"/><path d="M5 5l2.5 2.5M16.5 16.5 19 19M19 5l-2.5 2.5M7.5 16.5 5 19"/>',
    estrela: '<path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8z"/>',
    site:    '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    sair:    '<path d="M15 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h9"/><path d="M11 12h9M18 9l3 3-3 3"/>',
    clock:   '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bolt:    '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    plus:    '<path d="M12 5v14M5 12h14"/>',
    money:   '<path d="M3 7h18v10H3z"/><circle cx="12" cy="12" r="2.5"/>'
  };

  /* ---------- status / cores por módulo ---------- */
  var ST = {
    leads: [
      { key:'novo', label:'Novo', color:'var(--c-blue)' },
      { key:'contatado', label:'Contatado', color:'var(--c-amber)' },
      { key:'negociando', label:'Negociando', color:'var(--c-purple)' },
      { key:'fechado', label:'Fechado', color:'var(--c-green)' },
      { key:'perdido', label:'Perdido', color:'var(--c-red)' }
    ],
    clientes: [
      { key:'ativo', label:'Ativo', color:'var(--c-green)' },
      { key:'pausado', label:'Pausado', color:'var(--c-amber)' },
      { key:'encerrado', label:'Encerrado', color:'var(--c-red)' }
    ],
    projetos: [
      { key:'briefing', label:'Briefing', color:'var(--c-blue)' },
      { key:'producao', label:'Em produção', color:'var(--c-amber)' },
      { key:'revisao', label:'Revisão', color:'var(--c-purple)' },
      { key:'entregue', label:'Entregue', color:'var(--c-green)' }
    ],
    tarefas: [
      { key:'afazer', label:'A fazer', color:'var(--c-blue)' },
      { key:'fazendo', label:'Fazendo', color:'var(--c-amber)' },
      { key:'feito', label:'Feito', color:'var(--c-green)' }
    ],
    orcamentos: [
      { key:'rascunho', label:'Rascunho', color:'var(--text-muted)' },
      { key:'enviado', label:'Enviado', color:'var(--c-blue)' },
      { key:'aceito', label:'Aceito', color:'var(--c-green)' },
      { key:'recusado', label:'Recusado', color:'var(--c-red)' }
    ],
    equipe: [
      { key:'ativo', label:'Ativo', color:'var(--c-green)' },
      { key:'inativo', label:'Inativo', color:'var(--text-muted)' }
    ],
    marketing: [
      { key:'ideia', label:'Ideia', color:'var(--text-muted)' },
      { key:'produzindo', label:'Produzindo', color:'var(--c-amber)' },
      { key:'agendado', label:'Agendado', color:'var(--c-blue)' },
      { key:'publicado', label:'Publicado', color:'var(--c-green)' }
    ],
    automacoes: [
      { key:'ativa', label:'Ativa', color:'var(--c-green)' },
      { key:'pausada', label:'Pausada', color:'var(--text-muted)' }
    ]
  };
  function info(set, key) { for (var i=0;i<set.length;i++) if (set[i].key===key) return set[i]; return set[0]; }

  /* ---------- helpers ---------- */
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function iniciais(n){ var p=String(n||'?').trim().split(/\s+/); return ((p[0]?p[0][0]:'?')+(p.length>1?p[p.length-1][0]:'')).toUpperCase(); }
  function uid(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,7); }
  function moneyFmt(v){ v=Number(v)||0; return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }
  function fmtData(iso){ try{var d=new Date(iso);return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})+' · '+d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});}catch(e){return '';} }
  function fmtDia(iso){ try{return new Date(iso+'T00:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long'});}catch(e){return iso;} }
  function hoje(){ return new Date().toISOString().slice(0,10); }
  function pill(set, key){ var s=info(set,key); return '<span class="pill"><span class="dot" style="background:'+s.color+'"></span>'+s.label+'</span>'; }

  var toastTimer;
  function toast(msg){ var t=document.querySelector('.toast'); if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);} t.textContent=msg; requestAnimationFrame(function(){t.classList.add('show');}); clearTimeout(toastTimer); toastTimer=setTimeout(function(){t.classList.remove('show');},2200); }

  /* ---------- store (localStorage) ---------- */
  var store = {
    get:function(k){ try{return JSON.parse(localStorage.getItem('sette:'+k))||[];}catch(e){return [];} },
    set:function(k,v){ localStorage.setItem('sette:'+k, JSON.stringify(v)); },
    add:function(k,obj){ var a=store.get(k); obj.id=uid(); obj.created_at=new Date().toISOString(); a.unshift(obj); store.set(k,a); return obj; },
    update:function(k,id,campos){ var a=store.get(k); for(var i=0;i<a.length;i++) if(a[i].id===id){ for(var f in campos) a[i][f]=campos[f]; } store.set(k,a); },
    remove:function(k,id){ store.set(k, store.get(k).filter(function(x){return x.id!==id;})); }
  };

  /* ---------- IA direto no navegador (Groq gratuito) ---------- */
  var AGENTES_IA = {
    followup: {
      system: "Você é o agente de follow-up do Studio Sette, agência de marketing e fotografia em São Caetano do Sul. Escreve mensagens de WhatsApp curtas, calorosas e profissionais em português do Brasil para retomar contato com leads parados no funil. Tom humano e consultivo, nunca robótico. No máximo 1 emoji. Não invente dados. Devolva SÓ a mensagem pronta, sem aspas nem explicações.",
      montar: function(d){ return 'Escreva um follow-up para:\nEmpresa: '+(d.empresa||'—')+'\nResponsável: '+(d.dono||'—')+'\nNicho: '+(d.nicho||'—')+'\nInteresse: '+(d.interesse||'—')+'\nEtapa: '+(d.status||'novo')+'\nNotas: '+(d.notas||'nenhuma')+'\nObjetivo: reengajar de forma leve e avançar pra uma conversa.'; }
    },
    conteudo: {
      system: "Você é o agente de conteúdo do Studio Sette, agência de marketing e fotografia. Gera ideias de post, legendas e roteiros em português do Brasil, com linguagem envolvente para Instagram. Seja específico ao nicho. Formate limpo com títulos e listas quando fizer sentido.",
      montar: function(d){ return 'Gere conteúdo.\nNicho/empresa: '+(d.tema||d.empresa||'—')+'\nPedido: '+(d.pedido||'3 ideias de post com legenda e sugestão de foto'); }
    },
    orcamento: {
      system: "Você é o agente de orçamentos do Studio Sette. Monta propostas comerciais claras em português do Brasil a partir dos serviços e do briefing. Estruture: resumo, escopo, entregáveis e observações. Não invente preços fixos — use faixas ou deixe campo indicado.",
      montar: function(d){ return 'Monte uma proposta.\nCliente: '+(d.empresa||'—')+'\nServiços: '+(d.interesse||d.tema||'—')+'\nBriefing: '+(d.pedido||d.notas||'não informado'); }
    },
    atendimento: {
      system: "Você é o agente de atendimento do Studio Sette, agência de marketing e fotografia. Responde dúvidas de clientes de forma clara, simpática e objetiva em português do Brasil. Se não souber algo específico, oriente a falar com a equipe pelo WhatsApp.",
      montar: function(d){ return 'Pergunta do cliente: '+(d.pedido||d.tema||'—'); }
    },
    prospeccao: {
      system: "Você é o agente de prospecção do Studio Sette, agência de marketing e fotografia. Escreve a PRIMEIRA mensagem de WhatsApp para um negócio que a agência quer conquistar (prospecção fria). Português do Brasil, tom respeitoso e consultivo, personalizado ao nicho, gerando curiosidade sem parecer spam. Curta (2-4 linhas), no máximo 1 emoji. Devolva SÓ a mensagem, sem aspas.",
      montar: function(d){ return 'Negócio: '+(d.empresa||'—')+'\nNicho: '+(d.nicho||'—')+'\nRegião: '+(d.tema||'—')+'\nContexto: '+(d.pedido||'primeira abordagem'); }
    }
  };

  function chaveIA(){
    try { var c=JSON.parse(localStorage.getItem('sette:config')||'[]')[0]||{}; if(c.groq_key) return String(c.groq_key).trim(); } catch(e){}
    return String(window.GROQ_API_KEY||'').trim();
  }
  function chamarIA(agenteKey, dados){
    var key=chaveIA();
    if(!key || key.length<20){
      return Promise.reject('Chave da IA não configurada. Vá em Configurações e cole sua chave grátis do Groq (console.groq.com/keys).');
    }
    var a=AGENTES_IA[agenteKey];
    if(!a) return Promise.reject('Agente desconhecido.');
    return fetch('https://api.groq.com/openai/v1/chat/completions',{
      method:'POST',
      headers:{'content-type':'application/json','Authorization':'Bearer '+key},
      body:JSON.stringify({
        model:'llama-3.3-70b-versatile',
        messages:[{role:'system',content:a.system},{role:'user',content:a.montar(dados||{})}],
        max_tokens:2048, temperature:0.9
      })
    }).then(function(r){ return r.json().then(function(d){ return {ok:r.ok,d:d}; }); })
    .then(function(res){
      if(!res.ok){ throw (res.d.error&&res.d.error.message)||'Erro na API do Groq.'; }
      var texto=((res.d.choices&&res.d.choices[0]&&res.d.choices[0].message&&res.d.choices[0].message.content)||'').trim();
      if(!texto) throw 'O Groq não retornou texto.';
      try { registrarUsoIA(); } catch(e){}
      return texto;
    });
  }
  function modeloIA(){
    try { var c=JSON.parse(localStorage.getItem('sette:config')||'[]')[0]||{}; if(c.modelo) return c.modelo; } catch(e){}
    return 'llama-3.3-70b-versatile';
  }
  /* Conversa livre com a IA (Studio Sette Home) */
  function chatIA(mensagens){
    var key=chaveIA();
    if(!key || key.length<20) return Promise.reject('Chave da IA não configurada. Vá em Admin.');
    return fetch('https://api.groq.com/openai/v1/chat/completions',{
      method:'POST', headers:{'content-type':'application/json','Authorization':'Bearer '+key},
      body:JSON.stringify({ model:modeloIA(), messages:mensagens, max_tokens:2048, temperature:0.8 })
    }).then(function(r){ return r.json().then(function(d){ return {ok:r.ok,d:d}; }); })
    .then(function(res){
      if(!res.ok) throw (res.d.error&&res.d.error.message)||'Erro na API do Groq.';
      var t=((res.d.choices&&res.d.choices[0]&&res.d.choices[0].message&&res.d.choices[0].message.content)||'').trim();
      if(!t) throw 'Sem resposta.';
      try { registrarUsoIA(); } catch(e){}
      return t;
    });
  }

  /* ---------- Prospecção direto no navegador (OpenStreetMap) ---------- */
  var OSM_MAP={ restaurante:[['amenity','restaurant']], lanchonete:[['amenity','fast_food']], hamburgueria:[['amenity','fast_food']], pizzaria:[['amenity','restaurant']], cafe:[['amenity','cafe']], cafeteria:[['amenity','cafe']], bar:[['amenity','bar'],['amenity','pub']], padaria:[['shop','bakery']], estetica:[['shop','beauty']], beleza:[['shop','beauty']], salao:[['shop','hairdresser']], cabeleireiro:[['shop','hairdresser']], barbearia:[['shop','hairdresser']], academia:[['leisure','fitness_centre']], pilates:[['leisure','fitness_centre']], advocacia:[['office','lawyer']], advogado:[['office','lawyer']], dentista:[['amenity','dentist']], odontologia:[['amenity','dentist']], clinica:[['amenity','clinic']], farmacia:[['amenity','pharmacy']], petshop:[['shop','pet']], pet:[['shop','pet']], mercado:[['shop','supermarket'],['shop','convenience']], mercearia:[['shop','convenience']], roupa:[['shop','clothes']], moda:[['shop','clothes']], boutique:[['shop','clothes']], oficina:[['shop','car_repair']], mecanica:[['shop','car_repair']], imobiliaria:[['office','estate_agent']], imovel:[['office','estate_agent']], hotel:[['tourism','hotel']], pousada:[['tourism','guest_house']] };
  function semAcento(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').trim(); }

  function buscarProspeccao(nicho, cidade){
    return fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+encodeURIComponent(cidade+', Brasil'))
      .then(function(r){ return r.json(); })
      .then(function(nd){
        if(!nd || !nd.length) throw 'Cidade "'+cidade+'" não encontrada no mapa.';
        var b=nd[0].boundingbox; // [south, north, west, east]
        var bbox=b[0]+','+b[2]+','+b[1]+','+b[3]; // south,west,north,east
        var n=semAcento(nicho).replace(/s$/,'');
        var tags=OSM_MAP[n]||OSM_MAP[semAcento(nicho)]||[];
        var partes='';
        tags.forEach(function(kv){ partes+='node["'+kv[0]+'"="'+kv[1]+'"]('+bbox+');way["'+kv[0]+'"="'+kv[1]+'"]('+bbox+');'; });
        var rx=nicho.replace(/[.*+?^${}()|[\]\\]/g,'');
        partes+='node["name"~"'+rx+'",i]["amenity"]('+bbox+');node["name"~"'+rx+'",i]["shop"]('+bbox+');node["name"~"'+rx+'",i]["office"]('+bbox+');';
        var query='[out:json][timeout:25];('+partes+');out center tags 80;';
        return fetch('https://overpass-api.de/api/interpreter',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent(query)}).then(function(r){ return r.json(); });
      })
      .then(function(od){
        var els=(od&&od.elements)||[], vistos={}, out=[];
        els.forEach(function(el){
          var t=el.tags||{}; if(!t.name) return;
          var chave=semAcento(t.name); if(vistos[chave]) return; vistos[chave]=1;
          var website=t.website||t['contact:website']||t.url||'';
          var telefone=t.phone||t['contact:phone']||t['contact:mobile']||'';
          var endereco=[t['addr:street'],t['addr:housenumber'],t['addr:suburb'],t['addr:city']].filter(Boolean).join(', ');
          var temSite=!!website;
          out.push({ nome:t.name, endereco:endereco, telefone:telefone,
            whatsapp: telefone?'https://wa.me/55'+telefone.replace(/\D/g,''):'',
            website:website, site: temSite?'ok':'sem',
            motivo: temSite?'tem site (verifique a qualidade)':'sem site — oportunidade quente',
            score: temSite?45:90 });
        });
        out.sort(function(a,b){return b.score-a.score;});
        return out;
      });
  }

  /* ---------- seed de exemplo (1ª vez) ---------- */
  function seed(){
    if (localStorage.getItem('sette:seeded')) return;
    store.set('clientes', [
      { id:uid(), empresa:'Cafeteria Grão Nobre', contato:'Marina Alves', email:'marina@graonobre.com', telefone:'11 99888-1122', servicos:'Social + Fotografia', status:'ativo', valor_mensal:1800, obs:'', created_at:new Date().toISOString() },
      { id:uid(), empresa:'Estúdio Pilates Corpo&Mente', contato:'Rafael Souza', email:'rafa@corpomente.com', telefone:'11 99777-3344', servicos:'Site + Automação', status:'ativo', valor_mensal:1200, obs:'', created_at:new Date().toISOString() }
    ]);
    store.set('projetos', [
      { id:uid(), nome:'Novo site institucional', cliente:'Estúdio Pilates Corpo&Mente', tipo:'Site', status:'producao', prazo:hoje(), valor:3500, obs:'', created_at:new Date().toISOString() },
      { id:uid(), nome:'Ensaio de produtos - linha inverno', cliente:'Cafeteria Grão Nobre', tipo:'Fotografia', status:'briefing', prazo:'', valor:900, obs:'', created_at:new Date().toISOString() }
    ]);
    store.set('tarefas', [
      { id:uid(), titulo:'Enviar proposta de automação', projeto:'', responsavel:'Rodrigo', prioridade:'alta', status:'afazer', prazo:hoje(), created_at:new Date().toISOString() },
      { id:uid(), titulo:'Editar fotos do ensaio', projeto:'Ensaio de produtos - linha inverno', responsavel:'Equipe', prioridade:'media', status:'fazendo', prazo:'', created_at:new Date().toISOString() }
    ]);
    store.set('eventos', [
      { id:uid(), titulo:'Reunião de briefing', tipo:'Reunião', cliente:'Estúdio Pilates Corpo&Mente', data:hoje(), hora:'16:30', obs:'', created_at:new Date().toISOString() }
    ]);
    store.set('financeiro', [
      { id:uid(), descricao:'Mensalidade - Social', cliente:'Cafeteria Grão Nobre', valor:1800, tipo:'recebido', data:hoje(), created_at:new Date().toISOString() },
      { id:uid(), descricao:'Entrada projeto site', cliente:'Estúdio Pilates Corpo&Mente', valor:1750, tipo:'a_receber', data:hoje(), created_at:new Date().toISOString() }
    ]);
    localStorage.setItem('sette:seeded','1');
  }

  /* ---------- Supabase (auth + leads) ---------- */
  if (!window.SUPABASE_URL || window.SUPABASE_URL.indexOf('__')===0){ alert('Supabase não configurado (supabase-config.js).'); return; }
  var sb = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
  var LEADS = [];

  /* ---------- elementos ---------- */
  var loginScreen=document.getElementById('login-screen'), loginForm=document.getElementById('login-form'),
      loginError=document.getElementById('login-error'), loginBtn=document.getElementById('login-btn'),
      shell=document.getElementById('os-app'), sbNav=document.getElementById('sb-nav'),
      viewEl=document.getElementById('os-view'), headingEl=document.getElementById('tb-heading'),
      countEl=document.getElementById('tb-count'), toolsEl=document.getElementById('tb-tools'),
      scrim=document.getElementById('os-scrim'),
      modal=document.getElementById('os-modal'), modalBody=document.getElementById('os-modal-body');

  /* ---------- módulos ---------- */
  var MODULES = [
    { key:'home', label:'Studio Sette Home', icon:IC.centralia, group:'' },
    { key:'tarefas', label:'Tarefas', icon:IC.tarefas, group:'Operação' },
    { key:'whatsapp', label:'WhatsApp', icon:IC.whatsapp, group:'Operação' },
    { key:'agenda', label:'Agenda', icon:IC.agenda, group:'Operação' },
    { key:'clientes', label:'Clientes', icon:IC.clientes, group:'Operação' },
    { key:'arquivos', label:'Arquivos', icon:IC.arquivos, group:'Operação' },
    { key:'criativos', label:'Criativos', icon:IC.criativos, group:'Criação' },
    { key:'automacoes', label:'Automações', icon:IC.automacoes, group:'Criação' },
    { key:'prompts', label:'Prompts', icon:IC.prompts, group:'Criação' },
    { key:'agentes', label:'Agentes', icon:IC.agentes, group:'Criação' },
    { key:'equipe', label:'Equipe', icon:IC.equipe, group:'Gestão' },
    { key:'prospeccao', label:'Prospecção', icon:IC.prospec, group:'Gestão' },
    { key:'leads', label:'CRM', icon:IC.leads, group:'Gestão' },
    { key:'orcamentos', label:'Orçamentos', icon:IC.orcamento, group:'Gestão' },
    { key:'projetos', label:'Projetos', icon:IC.projetos, group:'Gestão' },
    { key:'analytics', label:'Analytics', icon:IC.analytics, group:'Gestão' },
    { key:'financeiro', label:'Financeiro', icon:IC.financ, group:'Gestão' },
    { key:'trafego', label:'Tráfego Pago', icon:IC.trafego, group:'Gestão' },
    { key:'admin', label:'Admin', icon:IC.config, group:'Sistema' }
  ];
  /* ---------- favoritos ---------- */
  function favs(){ try { return JSON.parse(localStorage.getItem('sette:favs')||'[]'); } catch(e){ return []; } }
  function toggleFav(k){ var f=favs(), i=f.indexOf(k); if(i>-1) f.splice(i,1); else f.push(k); localStorage.setItem('sette:favs',JSON.stringify(f)); renderSidebar(); }
  function modByKey(k){ for(var i=0;i<MODULES.length;i++) if(MODULES[i].key===k) return MODULES[i]; }
  var active = 'home';
  var leadView = 'list';

  function countFor(key){
    if (key==='leads') return LEADS.length;
    if (key==='dashboard'||key==='agentes'||key==='prospeccao'||key==='analytics'||key==='config'||key==='centralia') return null;
    return store.get(key).length;
  }
  /* ---------- uso da IA (para KPIs) ---------- */
  function registrarUsoIA(){
    var log=store.get('ia_log'), h=hoje(), achou=false;
    for(var i=0;i<log.length;i++) if(log[i].data===h){ log[i].n=(log[i].n||0)+1; achou=true; }
    if(!achou) log.push({data:h,n:1});
    store.set('ia_log', log.slice(-60));
  }
  function usoIA(dia){ var log=store.get('ia_log'); for(var i=0;i<log.length;i++) if(log[i].data===dia) return log[i].n||0; return 0; }
  function usoIATotal(){ return store.get('ia_log').reduce(function(s,l){return s+(l.n||0);},0); }
  function diaAtras(n){ var d=new Date(); d.setDate(d.getDate()-n); return d.toISOString().slice(0,10); }
  function variacao(atual, anterior){
    if(!anterior) return atual? {txt:'novo',cor:'var(--c-green)'} : {txt:'—',cor:'var(--text-muted)'};
    var p=Math.round((atual-anterior)/anterior*100);
    return { txt:(p>=0?'+':'')+p+'%', cor: p>0?'var(--c-green)':p<0?'var(--c-red)':'var(--text-muted)' };
  }
  function cfgGet(){ var a=store.get('config'); return (a&&a[0])||{}; }
  function cfgSet(o){ store.set('config',[o]); }

  function linhaSb(m, semEstrela){
    var c=countFor(m.key), fav=favs().indexOf(m.key)>-1;
    return '<div class="sb-row'+(active===m.key?' active':'')+(m.key==='home'?' sb-home':'')+'">'+
      '<button class="sb-item" data-mod="'+m.key+'">'+
        '<svg viewBox="0 0 24 24" class="ic">'+m.icon+'</svg><span>'+m.label+'</span>'+
        (c!=null?'<span class="sb-count">'+c+'</span>':'')+'</button>'+
      (semEstrela?'':'<button class="sb-star'+(fav?' on':'')+'" data-fav="'+m.key+'" title="'+(fav?'Remover dos favoritos':'Favoritar')+'">★</button>')+
    '</div>';
  }
  function renderSidebar(){
    var html='', f=favs();
    // 1) Studio Sette Home sempre no topo
    html += linhaSb(modByKey('home'), true);
    // 2) Favoritos (só aparece se tiver algum)
    if (f.length){
      html += '<div class="sb-section-label" style="margin-top:1rem">★ Favoritos</div>';
      f.forEach(function(k){ var m=modByKey(k); if(m) html += linhaSb(m); });
    }
    // 3) Demais módulos por grupo
    var lastGroup=null;
    MODULES.forEach(function(m){
      if (m.key==='home') return;
      if (m.group && m.group!==lastGroup){ html+='<div class="sb-section-label">'+m.group+'</div>'; lastGroup=m.group; }
      html += linhaSb(m);
    });
    sbNav.innerHTML=html;
    sbNav.querySelectorAll('.sb-item').forEach(function(b){ b.addEventListener('click',function(){ go(b.getAttribute('data-mod')); fecharSidebar(); }); });
    sbNav.querySelectorAll('.sb-star').forEach(function(b){ b.addEventListener('click',function(e){ e.stopPropagation(); toggleFav(b.getAttribute('data-fav')); }); });
  }

  function go(mod){ active=mod; renderSidebar(); toolsEl.innerHTML=''; render(); }

  function setHead(title, count){ headingEl.textContent=title; if(count==null){countEl.style.display='none';}else{countEl.style.display='';countEl.textContent=count;} }
  function addBtn(label, onClick){
    var b=document.createElement('button'); b.className='btn-primary';
    b.innerHTML='<svg viewBox="0 0 24 24" class="ic" style="width:16px;height:16px">'+IC.plus+'</svg>'+label;
    b.addEventListener('click', onClick); toolsEl.appendChild(b); return b;
  }

  /* ============ MODAL / FORM GENÉRICO ============ */
  function openModal(html){ modalBody.innerHTML=html; modal.classList.add('is-open'); modal.setAttribute('aria-hidden','false'); }
  function closeModal(){ modal.classList.remove('is-open'); modal.setAttribute('aria-hidden','true'); }
  modal.querySelectorAll('[data-modal-close]').forEach(function(el){ el.addEventListener('click',closeModal); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&modal.classList.contains('is-open')) closeModal(); });

  // fields: [{name,label,type,options,col2,placeholder,required}]
  function formHTML(title, fields, values){
    values=values||{};
    var inner=fields.map(function(f){
      var v=values[f.name]!=null?values[f.name]:'';
      var cls='field'+(f.col2?'':' col-2');
      var input;
      if (f.type==='select'){
        input='<select name="'+f.name+'">'+f.options.map(function(o){var val=o.value!=null?o.value:o; var lab=o.label!=null?o.label:o; return '<option value="'+esc(val)+'"'+(String(v)===String(val)?' selected':'')+'>'+esc(lab)+'</option>';}).join('')+'</select>';
      } else if (f.type==='textarea'){
        input='<textarea name="'+f.name+'" placeholder="'+esc(f.placeholder||'')+'">'+esc(v)+'</textarea>';
      } else {
        input='<input type="'+(f.type||'text')+'" name="'+f.name+'" value="'+esc(v)+'" placeholder="'+esc(f.placeholder||'')+'"'+(f.type==='number'?' step="0.01"':'')+'>';
      }
      return '<div class="'+cls+'"><label>'+esc(f.label)+'</label>'+input+'</div>';
    }).join('');
    return '<h2>'+esc(title)+'</h2><form id="os-form"><div class="form-grid">'+inner+'</div>'+
      '<div class="modal-actions"><button type="submit" class="btn-primary">Salvar</button>'+
      (values.id?'<button type="button" class="btn-danger" id="os-del">Excluir</button>':'')+'</div></form>';
  }

  function openForm(opts){
    // opts: {title, fields, values, onSave(data), onDelete(id)}
    openModal(formHTML(opts.title, opts.fields, opts.values));
    var form=document.getElementById('os-form');
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var data={}; opts.fields.forEach(function(f){ var el=form.elements[f.name]; data[f.name]= el?el.value.trim():''; });
      opts.onSave(data); closeModal();
    });
    var del=document.getElementById('os-del');
    if (del) del.addEventListener('click',function(){ if(confirm('Excluir este registro? Não dá pra desfazer.')){ opts.onDelete(opts.values.id); closeModal(); } });
  }

  /* ============ CRUD genérico p/ módulos localStorage ============ */
  function crudModule(cfg){
    // cfg: {key, singular, fields, columns(row)->tds, sortKey}
    setHead(cfg.title, store.get(cfg.key).length);
    addBtn('Novo '+cfg.singular, function(){ novo(); });
    var rows=store.get(cfg.key);
    if (cfg.sort) rows=rows.slice().sort(cfg.sort);

    if (!rows.length){
      viewEl.innerHTML = emptyState(cfg.icon, 'Nada em '+cfg.title.toLowerCase(), cfg.emptyMsg, 'Adicionar '+cfg.singular);
      var b=viewEl.querySelector('.btn-primary'); if(b) b.addEventListener('click', novo);
      return;
    }
    viewEl.innerHTML = banner()+'<div class="table-wrap"><div class="table-scroll"><table class="data-table"><thead><tr>'+
      cfg.head.map(function(h){return '<th'+(h.hide?' class="hide-sm"':'')+'>'+h.label+'</th>';}).join('')+'</tr></thead><tbody>'+
      rows.map(function(r){ return '<tr data-id="'+r.id+'">'+cfg.row(r)+'</tr>'; }).join('')+'</tbody></table></div></div>';
    viewEl.querySelectorAll('tbody tr').forEach(function(tr){
      tr.addEventListener('click',function(e){ if(e.target.closest('[data-stop]'))return; editar(tr.getAttribute('data-id')); });
    });

    function novo(){ openForm({ title:'Novo '+cfg.singular, fields:cfg.fields, values:{}, onSave:function(d){ store.add(cfg.key,d); toast(cfg.singular+' criado'); renderSidebar(); render(); } }); }
    function editar(id){ var r=null,a=store.get(cfg.key); for(var i=0;i<a.length;i++) if(a[i].id===id) r=a[i]; if(!r)return;
      openForm({ title:'Editar '+cfg.singular, fields:cfg.fields, values:r,
        onSave:function(d){ store.update(cfg.key,id,d); toast('Atualizado'); render(); },
        onDelete:function(){ store.remove(cfg.key,id); toast('Excluído'); renderSidebar(); render(); } }); }
  }

  function banner(){ return '<div class="os-banner"><svg viewBox="0 0 24 24" class="ic">'+IC.bolt+'</svg>Dados salvos neste navegador (localStorage). Depois migramos pro Supabase para acesso em qualquer dispositivo.</div>'; }
  function emptyState(icon, titulo, msg, btn){
    return '<div class="empty-state"><svg viewBox="0 0 24 24" class="ic">'+icon+'</svg><strong>'+esc(titulo)+'</strong>'+esc(msg||'')+
      (btn?'<div><button class="btn-primary">'+esc(btn)+'</button></div>':'')+'</div>';
  }

  /* ============ ROTEADOR ============ */
  function render(){
    if (active==='home') return renderHome();
    if (active==='whatsapp') return renderWhatsApp();
    if (active==='trafego') return renderTrafego();
    if (active==='admin') return renderAdmin();
    if (active==='dashboard') return renderDashboard();
    if (active==='leads') return renderLeads();
    if (active==='clientes') return renderClientes();
    if (active==='projetos') return renderProjetos();
    if (active==='tarefas') return renderTarefas();
    if (active==='agenda') return renderAgenda();
    if (active==='financeiro') return renderFinanceiro();
    if (active==='orcamentos') return renderOrcamentos();
    if (active==='equipe') return renderEquipe();
    if (active==='arquivos') return renderArquivos();
    if (active==='marketing') return renderMarketing();
    if (active==='criativos') return renderCriativos();
    if (active==='automacoes') return renderAutomacoes();
    if (active==='centralia') return renderCentralIA();
    if (active==='prompts') return renderPrompts();
    if (active==='analytics') return renderAnalytics();
    if (active==='config') return renderConfig();
    if (active==='prospeccao') return renderProspeccao();
    if (active==='agentes') return renderAgentes();
  }

  function avisoErro(msg){ return '<div class="os-banner" style="border-color:rgba(229,72,77,0.4);color:var(--c-red);margin-top:1rem"><svg viewBox="0 0 24 24" class="ic" style="color:var(--c-red)">'+IC.bolt+'</svg>'+msg+'</div>'; }

  /* ============ PROSPECÇÃO ============ */
  var prospecNicho = '', prospecCidade = '';
  function renderProspeccao(){
    setHead('Prospecção', null);
    viewEl.innerHTML =
      '<div class="os-banner"><svg viewBox="0 0 24 24" class="ic">'+IC.bolt+'</svg>Busca negócios na região via <strong>OpenStreetMap (grátis, sem chave)</strong> e destaca quem <strong>não tem site</strong> — leads quentes. A "Abordagem IA" usa o Groq (chave em config-ia.js).</div>'+
      '<div class="panel" style="max-width:660px;margin-bottom:1.2rem"><div class="panel-body">'+
        '<form id="pr-form"><div class="form-grid">'+
          '<div class="field"><label>Nicho</label><input id="pr-nicho" placeholder="Ex: restaurantes, estética, advocacia" required></div>'+
          '<div class="field"><label>Cidade / região</label><input id="pr-cidade" placeholder="Ex: São Caetano do Sul" required></div>'+
        '</div><div class="modal-actions"><button type="submit" class="btn-primary" style="flex:1;justify-content:center"><svg viewBox="0 0 24 24" class="ic" style="width:16px;height:16px">'+IC.prospec+'</svg>Buscar oportunidades</button></div></form>'+
      '</div></div><div id="pr-out"></div>';
    document.getElementById('pr-form').addEventListener('submit', function(e){
      e.preventDefault();
      prospecNicho=document.getElementById('pr-nicho').value.trim();
      prospecCidade=document.getElementById('pr-cidade').value.trim();
      var out=document.getElementById('pr-out');
      out.innerHTML='<div class="os-banner" style="margin-top:1rem"><svg viewBox="0 0 24 24" class="ic">'+IC.clock+'</svg>Buscando negócios no OpenStreetMap… (alguns segundos)</div>';
      buscarProspeccao(prospecNicho, prospecCidade).then(function(resultados){
        renderResultadosProspec(resultados, out);
      }).catch(function(err){ out.innerHTML=avisoErro(esc(String(err))); });
    });
  }

  function renderResultadosProspec(lista, out){
    if(!lista.length){ out.innerHTML=avisoErro('Nenhum negócio encontrado pra essa busca. Tente outro nicho ou região.'); return; }
    window._prospec = lista;
    var linhas = lista.map(function(p,i){
      var badge = p.site==='sem' ? '<span class="pill"><span class="dot" style="background:var(--c-green)"></span>Sem site</span>'
        : p.site==='ruim' ? '<span class="pill"><span class="dot" style="background:var(--c-amber)"></span>Site fraco</span>'
        : '<span class="pill"><span class="dot" style="background:var(--text-muted)"></span>Tem site</span>';
      var wa = p.whatsapp ? '<a class="wa-btn" href="'+p.whatsapp+'" target="_blank" rel="noopener" data-stop>WhatsApp</a>' : '<span class="muted">—</span>';
      var cor = p.score>=85?'var(--c-green)':p.score>=65?'var(--c-amber)':'var(--text-muted)';
      return '<tr>'+
        '<td><div class="cell-name">'+esc(p.nome)+'</div><div class="cell-sub">'+esc(p.endereco||'')+'</div></td>'+
        '<td>'+badge+(p.motivo?'<div class="cell-sub">'+esc(p.motivo)+'</div>':'')+'</td>'+
        '<td class="muted hide-sm">'+(p.nota?('★ '+p.nota+' · '+(p.avaliacoes||0)):'—')+'</td>'+
        '<td><strong style="color:'+cor+';font-family:var(--font-display);font-size:1.05rem">'+p.score+'</strong></td>'+
        '<td>'+wa+'</td>'+
        '<td style="white-space:nowrap"><button class="btn-ghost" data-crm="'+i+'" data-stop>+ CRM</button> <button class="btn-ghost" data-msg="'+i+'" data-stop>Abordagem IA</button></td>'+
      '</tr>';
    }).join('');
    out.innerHTML='<div class="kpi-row" style="grid-template-columns:repeat(3,1fr);margin-bottom:1rem">'+
      '<div class="kpi" style="--kpi-c:var(--c-green)"><div class="kpi-label">Sem site</div><div class="kpi-value">'+lista.filter(function(p){return p.site==='sem';}).length+'</div></div>'+
      '<div class="kpi" style="--kpi-c:var(--c-amber)"><div class="kpi-label">Com site</div><div class="kpi-value">'+lista.filter(function(p){return p.site!=='sem';}).length+'</div></div>'+
      '<div class="kpi" style="--kpi-c:var(--accent)"><div class="kpi-label">Total</div><div class="kpi-value">'+lista.length+'</div></div>'+
    '</div>'+
    '<div class="table-wrap"><div class="table-scroll"><table class="data-table"><thead><tr><th>Negócio</th><th>Site</th><th class="hide-sm">Nota</th><th>Score</th><th>Contato</th><th></th></tr></thead><tbody>'+linhas+'</tbody></table></div></div>';
    out.querySelectorAll('[data-crm]').forEach(function(b){ b.addEventListener('click',function(){ enviarProCRM(lista[+b.getAttribute('data-crm')], b); }); });
    out.querySelectorAll('[data-msg]').forEach(function(b){ b.addEventListener('click',function(){ abordagemProspec(lista[+b.getAttribute('data-msg')]); }); });
  }

  function enviarProCRM(p, btn){
    var lead={ empresa:p.nome, dono:'A definir', nicho:prospecNicho||'—', interesse:'Sites',
      status:'novo', assunto:'Prospecção — '+(p.site==='sem'?'sem site':'site fraco'),
      site:p.website||null,
      notas:'Score '+p.score+'. '+(p.endereco||'')+(p.telefone?(' · '+p.telefone):'')+(p.motivo?(' · '+p.motivo):'') };
    if(btn){ btn.disabled=true; btn.textContent='Enviando…'; }
    sb.from('leads').insert(lead).then(function(res){
      if(res.error){ toast('Erro ao salvar — rode supabase-auth-insert.sql'); if(btn){btn.disabled=false;btn.textContent='+ CRM';} return; }
      toast('Enviado pro CRM ✓');
      if(btn){ btn.textContent='No CRM ✓'; }
      carregarLeads(function(){ renderSidebar(); });
    });
  }

  function abordagemProspec(p){
    openModal('<h2><svg viewBox="0 0 24 24" class="ic" style="display:inline-block;width:20px;height:20px;vertical-align:-3px;color:var(--c-blue)">'+IC.agentes+'</svg> Abordagem — '+esc(p.nome)+'</h2>'+
      '<div id="ab-out"><div class="os-banner"><svg viewBox="0 0 24 24" class="ic">'+IC.clock+'</svg>Gerando mensagem com o Claude…</div></div>');
    var ctx = p.site==='sem' ? 'O negócio não tem site.' : 'O negócio tem site, mas pode ser melhorado.';
    chamarIA('prospeccao',{empresa:p.nome,nicho:prospecNicho,tema:prospecCidade,pedido:'Primeira abordagem por WhatsApp. '+ctx+' Ofereça o Studio Sette de forma leve e consultiva.'}).then(function(texto){
      var o=document.getElementById('ab-out'); if(!o) return;
      o.innerHTML='<div class="panel"><div class="panel-body"><div style="white-space:pre-wrap;font-size:.9rem;line-height:1.55;color:var(--text-soft)">'+esc(texto)+'</div></div></div>'+
        '<div class="modal-actions">'+(p.whatsapp?'<a class="btn-ghost" href="'+p.whatsapp+'" target="_blank" rel="noopener">Abrir WhatsApp</a>':'')+'<button class="btn-primary" id="ab-copy" style="flex:1;justify-content:center">Copiar mensagem</button></div>';
      document.getElementById('ab-copy').addEventListener('click',function(){ navigator.clipboard.writeText(texto).then(function(){toast('Copiado');}); });
    }).catch(function(err){ var o=document.getElementById('ab-out'); if(o) o.innerHTML=avisoErro(esc(String(err))); });
  }

  /* ============ DASHBOARD ============ */
  function renderDashboard(){
    setHead('Dashboard', null);
    var clientes=store.get('clientes'), projetos=store.get('projetos'), tarefas=store.get('tarefas'),
        eventos=store.get('eventos'), fin=store.get('financeiro');
    var leadsNovos=LEADS.filter(function(l){return (l.status||'novo')==='novo';}).length;
    var projAtivos=projetos.filter(function(p){return p.status!=='entregue';}).length;
    var recebido=fin.filter(function(f){return f.tipo==='recebido';}).reduce(function(s,f){return s+(Number(f.valor)||0);},0);
    var aReceber=fin.filter(function(f){return f.tipo==='a_receber';}).reduce(function(s,f){return s+(Number(f.valor)||0);},0);
    var tarefasHoje=tarefas.filter(function(t){return t.status!=='feito'&&(t.prazo===hoje()||t.prazo<hoje());});
    var evHoje=eventos.filter(function(e){return e.data>=hoje();}).sort(function(a,b){return (a.data+a.hora).localeCompare(b.data+b.hora);}).slice(0,4);

    function kpi(label,val,sub,color,icon,delta){
      var d = delta? '<span style="font-size:.78rem;font-weight:700;color:'+delta.cor+';margin-left:.45rem">'+delta.txt+'</span>' : '';
      return '<div class="kpi" style="--kpi-c:'+color+'"><div class="kpi-label"><svg viewBox="0 0 24 24" class="ic">'+icon+'</svg>'+label+'</div>'+
        '<div class="kpi-value" style="display:flex;align-items:baseline">'+val+d+'</div><div class="kpi-sub">'+sub+'</div></div>';
    }
    // --- comparativos mês a mês ---
    var mesAtual=new Date().toISOString().slice(0,7);
    var dAnt=new Date(); dAnt.setMonth(dAnt.getMonth()-1);
    var mesAnt=dAnt.toISOString().slice(0,7);
    var recMes=fin.filter(function(f){return f.tipo==='recebido'&&(f.data||'').slice(0,7)===mesAtual;}).reduce(function(s,f){return s+(Number(f.valor)||0);},0);
    var recAnt=fin.filter(function(f){return f.tipo==='recebido'&&(f.data||'').slice(0,7)===mesAnt;}).reduce(function(s,f){return s+(Number(f.valor)||0);},0);
    var leadsMes=LEADS.filter(function(l){return (l.created_at||'').slice(0,7)===mesAtual;}).length;
    var leadsAnt=LEADS.filter(function(l){return (l.created_at||'').slice(0,7)===mesAnt;}).length;
    var cliMes=clientes.filter(function(c){return (c.created_at||'').slice(0,7)===mesAtual;}).length;
    var cliAnt=clientes.filter(function(c){return (c.created_at||'').slice(0,7)===mesAnt;}).length;
    var iaHoje=usoIA(hoje()), iaOntem=usoIA(diaAtras(1));

    // funil de leads
    var total=LEADS.length||1;
    var funil=ST.leads.map(function(s){ var n=LEADS.filter(function(l){return (l.status||'novo')===s.key;}).length;
      return '<div class="funnel-row"><span class="pill"><span class="dot" style="background:'+s.color+'"></span>'+s.label+'</span>'+
        '<div class="funnel-bar"><span style="width:'+Math.round(n/total*100)+'%;background:'+s.color+'"></span></div><span class="fn-count">'+n+'</span></div>'; }).join('');

    var railTarefas = tarefasHoje.length? tarefasHoje.slice(0,5).map(function(t){var s=info(ST.tarefas,t.status);return '<div class="rail-item"><span class="ri-dot" style="background:'+s.color+'"></span><div class="ri-main">'+esc(t.titulo)+'<div class="ri-sub">'+(t.prazo?('vence '+t.prazo.split('-').reverse().slice(0,2).join('/')):'sem prazo')+' · '+esc(t.responsavel||'—')+'</div></div></div>';}).join('') : '<div class="rail-empty">Nada pra hoje 🎉</div>';
    var railAgenda = evHoje.length? evHoje.map(function(e){return '<div class="rail-item"><span class="ri-dot" style="background:var(--c-teal)"></span><div class="ri-main">'+esc(e.titulo)+'<div class="ri-sub">'+e.data.split('-').reverse().slice(0,2).join('/')+' · '+esc(e.hora||'')+' · '+esc(e.cliente||'')+'</div></div></div>';}).join('') : '<div class="rail-empty">Sem compromissos próximos</div>';
    var railLeads = LEADS.slice(0,5).map(function(l){var s=info(ST.leads,l.status||'novo');return '<div class="rail-item"><span class="ri-dot" style="background:'+s.color+'"></span><div class="ri-main">'+esc(l.empresa)+'<div class="ri-sub">'+esc(l.interesse||'')+' · '+fmtData(l.created_at)+'</div></div></div>';}).join('')||'<div class="rail-empty">Nenhum lead ainda</div>';

    viewEl.innerHTML =
      '<div class="kpi-row">'+
        kpi('Receita do mês', moneyFmt(recMes), moneyFmt(aReceber)+' a receber', 'var(--accent)', IC.money, variacao(recMes,recAnt))+
        kpi('Leads ativos', LEADS.length, leadsNovos+' novos aguardando', 'var(--c-blue)', IC.leads, variacao(leadsMes,leadsAnt))+
        kpi('Clientes', clientes.filter(function(c){return c.status==='ativo';}).length, clientes.length+' no total', 'var(--c-green)', IC.clientes, variacao(cliMes,cliAnt))+
        kpi('Ações da IA hoje', iaHoje, usoIATotal()+' no total', 'var(--c-purple)', IC.centralia, variacao(iaHoje,iaOntem))+
      '</div>'+
      '<div class="dash-grid"><div>'+
        '<div class="panel"><div class="panel-head"><h2>Funil de leads</h2><button class="link" data-goto="leads">Abrir CRM →</button></div><div class="panel-body"><div class="funnel">'+funil+'</div></div></div>'+
        '<div class="panel"><div class="panel-head"><h2>Projetos em andamento</h2><button class="link" data-goto="projetos">Ver todos →</button></div><div class="panel-body">'+
          (projAtivos? '<div class="funnel">'+projetos.filter(function(p){return p.status!=='entregue';}).slice(0,5).map(function(p){var s=info(ST.projetos,p.status);return '<div class="funnel-row"><span class="pill"><span class="dot" style="background:'+s.color+'"></span>'+esc(p.status?info(ST.projetos,p.status).label:'')+'</span><div class="ri-main">'+esc(p.nome)+'<div class="ri-sub">'+esc(p.cliente||'—')+(p.prazo?(' · entrega '+p.prazo.split('-').reverse().slice(0,2).join('/')):'')+'</div></div></div>';}).join('')+'</div>' : '<div class="rail-empty">Nenhum projeto em andamento</div>')+
        '</div></div>'+
      '</div><div>'+
        '<div class="rail-card"><h3><svg viewBox="0 0 24 24" class="ic">'+IC.tarefas+'</svg>Tarefas de hoje</h3>'+railTarefas+'</div>'+
        '<div class="rail-card"><h3><svg viewBox="0 0 24 24" class="ic">'+IC.agenda+'</svg>Próximos na agenda</h3>'+railAgenda+'</div>'+
        '<div class="rail-card"><h3><svg viewBox="0 0 24 24" class="ic">'+IC.leads+'</svg>Leads recentes</h3>'+railLeads+'</div>'+
      '</div></div>';

    viewEl.querySelectorAll('[data-goto]').forEach(function(b){ b.addEventListener('click',function(){ go(b.getAttribute('data-goto')); }); });
  }

  /* ============ LEADS (Supabase) ============ */
  function carregarLeads(cb){
    sb.from('leads').select('*').order('created_at',{ascending:false}).then(function(res){
      if (!res.error) LEADS=res.data||[];
      if (cb) cb();
    });
  }
  function waLead(l){ return 'https://wa.me/'+PHONE+'?text='+encodeURIComponent('Olá '+(l.dono||'')+'! Aqui é do Studio Sette, sobre a '+(l.empresa||'')+'.'); }

  function renderLeads(){
    setHead('Leads / CRM', LEADS.length);
    // toolbar: toggle lista/kanban
    var tg=document.createElement('div'); tg.className='tb-viewtoggle';
    tg.innerHTML='<button class="vt-btn'+(leadView==='list'?' active':'')+'" data-v="list">Lista</button><button class="vt-btn'+(leadView==='kanban'?' active':'')+'" data-v="kanban">Kanban</button>';
    toolsEl.appendChild(tg);
    tg.querySelectorAll('.vt-btn').forEach(function(b){ b.addEventListener('click',function(){ leadView=b.getAttribute('data-v'); toolsEl.innerHTML=''; renderLeads(); }); });

    if (!LEADS.length){ viewEl.innerHTML=emptyState(IC.leads,'Nenhum lead ainda','Quando alguém preencher o formulário do site, aparece aqui.'); return; }
    if (leadView==='kanban') return leadsKanban();

    viewEl.innerHTML='<div class="table-wrap"><div class="table-scroll"><table class="data-table"><thead><tr>'+
      '<th>Empresa</th><th class="hide-sm">Nicho</th><th class="hide-sm">Interesse</th><th>Status</th><th class="hide-sm">Entrou</th><th></th></tr></thead><tbody>'+
      LEADS.map(function(l){ return '<tr data-id="'+l.id+'">'+
        '<td><div class="cell-main"><span class="avatar">'+esc(iniciais(l.empresa))+'</span><div><div class="cell-name">'+esc(l.empresa)+'</div><div class="cell-sub">'+esc(l.dono)+'</div></div></div></td>'+
        '<td class="hide-sm"><span class="chip">'+esc(l.nicho||'—')+'</span></td>'+
        '<td class="hide-sm"><span class="chip accent">'+esc(l.interesse||'—')+'</span></td>'+
        '<td>'+pill(ST.leads,l.status||'novo')+'</td>'+
        '<td class="muted hide-sm">'+fmtData(l.created_at)+'</td>'+
        '<td><a class="wa-btn" href="'+waLead(l)+'" target="_blank" rel="noopener" data-stop>WhatsApp</a></td></tr>'; }).join('')+
      '</tbody></table></div></div>';
    viewEl.querySelectorAll('tbody tr').forEach(function(tr){ tr.addEventListener('click',function(e){ if(e.target.closest('[data-stop]'))return; leadDetail(tr.getAttribute('data-id')); }); });
  }

  var draggingId=null;
  function leadsKanban(){
    viewEl.innerHTML='<div class="kanban">'+ST.leads.map(function(s){
      var doS=LEADS.filter(function(l){return (l.status||'novo')===s.key;});
      var cards=doS.map(function(l){ return '<article class="kard" draggable="true" data-id="'+l.id+'" style="--kc:'+s.color+'"><h4>'+esc(l.empresa)+'</h4><div class="kard-sub">'+esc(l.dono)+'</div><div class="kard-tags"><span class="chip accent">'+esc(l.interesse||'—')+'</span><span class="chip">'+esc(l.nicho||'—')+'</span></div><div class="kard-foot"><span>'+fmtData(l.created_at)+'</span><a class="wa-btn" href="'+waLead(l)+'" target="_blank" rel="noopener" data-stop>Zap</a></div></article>'; }).join('')||'<div class="col-empty">Vazio</div>';
      return '<section class="kanban-col" data-status="'+s.key+'"><div class="col-head"><span class="col-dot" style="background:'+s.color+'"></span>'+s.label+'<span class="col-count">'+doS.length+'</span></div><div class="col-body">'+cards+'</div></section>';
    }).join('')+'</div>';

    viewEl.querySelectorAll('.kard').forEach(function(c){
      c.addEventListener('dragstart',function(e){ draggingId=c.getAttribute('data-id'); c.classList.add('dragging'); e.dataTransfer.effectAllowed='move'; });
      c.addEventListener('dragend',function(){ c.classList.remove('dragging'); draggingId=null; });
      c.addEventListener('click',function(e){ if(e.target.closest('[data-stop]'))return; leadDetail(c.getAttribute('data-id')); });
    });
    viewEl.querySelectorAll('.kanban-col').forEach(function(col){
      col.addEventListener('dragover',function(e){ e.preventDefault(); col.classList.add('drag-over'); });
      col.addEventListener('dragleave',function(){ col.classList.remove('drag-over'); });
      col.addEventListener('drop',function(e){ e.preventDefault(); col.classList.remove('drag-over'); var ns=col.getAttribute('data-status'); if(!draggingId)return; var id=draggingId;
        sb.from('leads').update({status:ns}).eq('id',id).then(function(res){ if(res.error){toast('Erro ao salvar');return;} for(var i=0;i<LEADS.length;i++) if(LEADS[i].id===id) LEADS[i].status=ns; renderLeads(); renderSidebar(); toast('Movido para '+info(ST.leads,ns).label); }); });
    });
  }

  function leadDetail(id){
    var l=null; for(var i=0;i<LEADS.length;i++) if(LEADS[i].id===id) l=LEADS[i]; if(!l)return;
    var opts=ST.leads.map(function(s){return '<option value="'+s.key+'"'+((l.status||'novo')===s.key?' selected':'')+'>'+s.label+'</option>';}).join('');
    var ig=l.instagram?'<a href="https://instagram.com/'+esc(l.instagram.replace(/^@/,''))+'" target="_blank" rel="noopener">'+esc(l.instagram)+'</a>':'<span class="muted">—</span>';
    var site=l.site?'<a href="'+(l.site.indexOf('http')===0?esc(l.site):'https://'+esc(l.site))+'" target="_blank" rel="noopener">'+esc(l.site)+'</a>':'<span class="muted">—</span>';
    openModal('<h2>'+esc(l.empresa)+'</h2><p class="muted" style="margin-top:-.7rem;margin-bottom:1rem;font-size:.85rem">'+esc(l.dono)+' · '+fmtData(l.created_at)+'</p>'+
      '<div style="margin-bottom:1rem">'+pill(ST.leads,l.status||'novo')+'</div>'+
      '<div class="detail-meta">'+
        '<div class="di"><div class="di-label">Nicho</div><div class="di-value">'+esc(l.nicho)+'</div></div>'+
        '<div class="di"><div class="di-label">Interesse</div><div class="di-value">'+esc(l.interesse)+'</div></div>'+
        '<div class="di"><div class="di-label">Instagram</div><div class="di-value">'+ig+'</div></div>'+
        '<div class="di"><div class="di-label">Site</div><div class="di-value">'+site+'</div></div>'+
        (l.assunto?'<div class="di full"><div class="di-label">Veio de</div><div class="di-value">'+esc(l.assunto)+'</div></div>':'')+
      '</div>'+
      '<div class="field col-2"><label>Status</label><select id="l-status">'+opts+'</select></div>'+
      '<div class="field col-2" style="margin-top:.6rem"><label>Notas</label><textarea id="l-notas" placeholder="Anotações…">'+esc(l.notas||'')+'</textarea></div>'+
      '<div class="modal-actions"><button class="btn-primary" id="l-save">Salvar</button><button class="btn-danger" id="l-del">Excluir</button></div>'+
      '<a class="btn-ghost" style="justify-content:center;margin-top:.7rem;width:100%" href="'+waLead(l)+'" target="_blank" rel="noopener">Chamar no WhatsApp</a>');
    document.getElementById('l-save').addEventListener('click',function(){
      var campos={status:document.getElementById('l-status').value, notas:document.getElementById('l-notas').value.trim()||null};
      sb.from('leads').update(campos).eq('id',id).then(function(res){ if(res.error){toast('Erro');return;} for(var i=0;i<LEADS.length;i++) if(LEADS[i].id===id){LEADS[i].status=campos.status;LEADS[i].notas=campos.notas;} closeModal(); renderLeads(); renderSidebar(); toast('Lead atualizado'); }); });
    document.getElementById('l-del').addEventListener('click',function(){ if(!confirm('Excluir o lead da '+l.empresa+'?'))return;
      sb.from('leads').delete().eq('id',id).then(function(res){ if(res.error){toast('Erro');return;} LEADS=LEADS.filter(function(x){return x.id!==id;}); closeModal(); renderLeads(); renderSidebar(); toast('Lead excluído'); }); });
  }

  /* ============ CLIENTES ============ */
  function renderClientes(){
    var statusOpts=ST.clientes.map(function(s){return {value:s.key,label:s.label};});
    crudModule({
      key:'clientes', title:'Clientes', singular:'cliente', icon:IC.clientes,
      emptyMsg:'Cadastre quem já fechou com a agência.',
      fields:[
        {name:'empresa',label:'Empresa'},{name:'contato',label:'Contato (nome)'},
        {name:'email',label:'E-mail'},{name:'telefone',label:'Telefone / WhatsApp'},
        {name:'instagram',label:'Instagram'},{name:'site',label:'Site'},
        {name:'servicos',label:'Serviços',col2:true,placeholder:'Ex: Social + Fotografia'},
        {name:'valor_mensal',label:'Valor mensal (R$)',type:'number'},
        {name:'status',label:'Status',type:'select',options:statusOpts},
        {name:'acessos',label:'Acessos e senhas (guardado só neste navegador)',type:'textarea',col2:true,placeholder:'Ex: Instagram: user / senha\nGoogle: ...'},
        {name:'obs',label:'Observações',type:'textarea',col2:true}
      ],
      head:[{label:'Empresa'},{label:'Serviços',hide:true},{label:'Mensal',hide:true},{label:'Status'},{label:'Contato',hide:true}],
      row:function(c){ return '<td><div class="cell-main"><span class="avatar">'+esc(iniciais(c.empresa))+'</span><div><div class="cell-name">'+esc(c.empresa)+'</div><div class="cell-sub">'+esc(c.contato||'')+'</div></div></div></td>'+
        '<td class="hide-sm"><span class="chip">'+esc(c.servicos||'—')+'</span></td>'+
        '<td class="hide-sm muted">'+(c.valor_mensal?moneyFmt(c.valor_mensal):'—')+'</td>'+
        '<td>'+pill(ST.clientes,c.status||'ativo')+'</td>'+
        '<td class="hide-sm muted">'+esc(c.telefone||c.email||'—')+'</td>'; }
    });
  }

  /* ============ PROJETOS (kanban) ============ */
  var projView='kanban';
  function renderProjetos(){
    setHead('Projetos', store.get('projetos').length);
    var tg=document.createElement('div'); tg.className='tb-viewtoggle';
    tg.innerHTML='<button class="vt-btn'+(projView==='kanban'?' active':'')+'" data-v="kanban">Kanban</button><button class="vt-btn'+(projView==='list'?' active':'')+'" data-v="list">Lista</button>';
    toolsEl.appendChild(tg);
    tg.querySelectorAll('.vt-btn').forEach(function(b){ b.addEventListener('click',function(){ projView=b.getAttribute('data-v'); toolsEl.innerHTML=''; renderProjetos(); }); });
    addBtn('Novo projeto', novoProj);

    var projetos=store.get('projetos');
    if (!projetos.length){ viewEl.innerHTML=emptyState(IC.projetos,'Nenhum projeto','Crie o primeiro trabalho da agência.','Novo projeto'); var b=viewEl.querySelector('.btn-primary'); if(b)b.addEventListener('click',novoProj); return; }

    if (projView==='list'){
      viewEl.innerHTML=banner()+'<div class="table-wrap"><div class="table-scroll"><table class="data-table"><thead><tr><th>Projeto</th><th class="hide-sm">Cliente</th><th class="hide-sm">Tipo</th><th>Status</th><th class="hide-sm">Valor</th><th class="hide-sm">Prazo</th></tr></thead><tbody>'+
        projetos.map(function(p){return '<tr data-id="'+p.id+'"><td><div class="cell-name">'+esc(p.nome)+'</div></td><td class="hide-sm muted">'+esc(p.cliente||'—')+'</td><td class="hide-sm"><span class="chip">'+esc(p.tipo||'—')+'</span></td><td>'+pill(ST.projetos,p.status||'briefing')+'</td><td class="hide-sm muted">'+(p.valor?moneyFmt(p.valor):'—')+'</td><td class="hide-sm muted">'+(p.prazo?p.prazo.split('-').reverse().join('/'):'—')+'</td></tr>';}).join('')+'</tbody></table></div></div>';
      viewEl.querySelectorAll('tbody tr').forEach(function(tr){ tr.addEventListener('click',function(){ editarProj(tr.getAttribute('data-id')); }); });
      return;
    }
    // kanban
    viewEl.innerHTML=banner()+'<div class="kanban">'+ST.projetos.map(function(s){
      var doS=projetos.filter(function(p){return (p.status||'briefing')===s.key;});
      var cards=doS.map(function(p){return '<article class="kard" draggable="true" data-id="'+p.id+'" style="--kc:'+s.color+'"><h4>'+esc(p.nome)+'</h4><div class="kard-sub">'+esc(p.cliente||'—')+'</div><div class="kard-tags"><span class="chip">'+esc(p.tipo||'—')+'</span>'+(p.valor?'<span class="chip accent">'+moneyFmt(p.valor)+'</span>':'')+'</div>'+(p.prazo?'<div class="kard-foot"><span>entrega '+p.prazo.split('-').reverse().slice(0,2).join('/')+'</span></div>':'')+'</article>';}).join('')||'<div class="col-empty">Vazio</div>';
      return '<section class="kanban-col" data-status="'+s.key+'"><div class="col-head"><span class="col-dot" style="background:'+s.color+'"></span>'+s.label+'<span class="col-count">'+doS.length+'</span></div><div class="col-body">'+cards+'</div></section>';
    }).join('')+'</div>';
    ligarKanbanStore('projetos', ST.projetos, editarProj);

    function novoProj(){ openForm({title:'Novo projeto', fields:projFields(), values:{}, onSave:function(d){ store.add('projetos',d); toast('Projeto criado'); renderSidebar(); renderProjetos(); }}); }
    function editarProj(id){ var r=null,a=store.get('projetos'); for(var i=0;i<a.length;i++) if(a[i].id===id) r=a[i]; if(!r)return;
      openForm({title:'Editar projeto', fields:projFields(), values:r, onSave:function(d){ store.update('projetos',id,d); toast('Atualizado'); renderProjetos(); }, onDelete:function(){ store.remove('projetos',id); toast('Excluído'); renderSidebar(); renderProjetos(); }}); }
  }
  function projFields(){ var clientes=store.get('clientes').map(function(c){return c.empresa;});
    return [ {name:'nome',label:'Nome do projeto',col2:true},
      {name:'cliente',label:'Cliente',type:'select',options:[''].concat(clientes)},
      {name:'tipo',label:'Tipo',type:'select',options:['Site','Fotografia','Vídeo','Social','Automação','Outro']},
      {name:'status',label:'Status',type:'select',options:ST.projetos.map(function(s){return {value:s.key,label:s.label};})},
      {name:'valor',label:'Valor (R$)',type:'number'},
      {name:'prazo',label:'Prazo de entrega',type:'date'},
      {name:'obs',label:'Observações',type:'textarea',col2:true} ]; }

  /* kanban genérico p/ store (projetos/tarefas) */
  function ligarKanbanStore(key, set, onEdit){
    viewEl.querySelectorAll('.kard').forEach(function(c){
      c.addEventListener('dragstart',function(e){ draggingId=c.getAttribute('data-id'); c.classList.add('dragging'); e.dataTransfer.effectAllowed='move'; });
      c.addEventListener('dragend',function(){ c.classList.remove('dragging'); draggingId=null; });
      c.addEventListener('click',function(e){ if(e.target.closest('[data-stop]'))return; onEdit(c.getAttribute('data-id')); });
    });
    viewEl.querySelectorAll('.kanban-col').forEach(function(col){
      col.addEventListener('dragover',function(e){ e.preventDefault(); col.classList.add('drag-over'); });
      col.addEventListener('dragleave',function(){ col.classList.remove('drag-over'); });
      col.addEventListener('drop',function(e){ e.preventDefault(); col.classList.remove('drag-over'); var ns=col.getAttribute('data-status'); if(!draggingId)return; store.update(key,draggingId,{status:ns}); draggingId=null; render(); toast('Movido para '+info(set,ns).label); });
    });
  }

  /* ============ TAREFAS (kanban) ============ */
  function renderTarefas(){
    setHead('Tarefas', store.get('tarefas').length);
    addBtn('Nova tarefa', novoT);
    var tarefas=store.get('tarefas');
    if (!tarefas.length){ viewEl.innerHTML=emptyState(IC.tarefas,'Nenhuma tarefa','Organize os afazeres da equipe.','Nova tarefa'); var b=viewEl.querySelector('.btn-primary'); if(b)b.addEventListener('click',novoT); return; }
    viewEl.innerHTML=banner()+'<div class="kanban">'+ST.tarefas.map(function(s){
      var doS=tarefas.filter(function(t){return (t.status||'afazer')===s.key;});
      var cards=doS.map(function(t){var pr=t.prioridade||'media'; var pc=pr==='alta'?'var(--c-red)':pr==='baixa'?'var(--c-blue)':'var(--c-amber)';
        return '<article class="kard" draggable="true" data-id="'+t.id+'" style="--kc:'+s.color+'"><h4>'+esc(t.titulo)+'</h4>'+(t.projeto?'<div class="kard-sub">'+esc(t.projeto)+'</div>':'')+'<div class="kard-tags"><span class="chip" style="color:'+pc+'">● '+pr+'</span>'+(t.responsavel?'<span class="chip">'+esc(t.responsavel)+'</span>':'')+'</div>'+(t.prazo?'<div class="kard-foot"><span>vence '+t.prazo.split('-').reverse().slice(0,2).join('/')+'</span></div>':'')+'</article>';}).join('')||'<div class="col-empty">Vazio</div>';
      return '<section class="kanban-col" data-status="'+s.key+'"><div class="col-head"><span class="col-dot" style="background:'+s.color+'"></span>'+s.label+'<span class="col-count">'+doS.length+'</span></div><div class="col-body">'+cards+'</div></section>';
    }).join('')+'</div>';
    ligarKanbanStore('tarefas', ST.tarefas, editarT);

    function tFields(){ var proj=store.get('projetos').map(function(p){return p.nome;});
      return [ {name:'titulo',label:'Tarefa',col2:true},
        {name:'projeto',label:'Projeto',type:'select',options:[''].concat(proj)},
        {name:'responsavel',label:'Responsável'},
        {name:'prioridade',label:'Prioridade',type:'select',options:['baixa','media','alta']},
        {name:'status',label:'Status',type:'select',options:ST.tarefas.map(function(s){return {value:s.key,label:s.label};})},
        {name:'prazo',label:'Prazo',type:'date',col2:true} ]; }
    function novoT(){ openForm({title:'Nova tarefa', fields:tFields(), values:{prioridade:'media'}, onSave:function(d){ store.add('tarefas',d); toast('Tarefa criada'); renderSidebar(); renderTarefas(); }}); }
    function editarT(id){ var r=null,a=store.get('tarefas'); for(var i=0;i<a.length;i++) if(a[i].id===id) r=a[i]; if(!r)return;
      openForm({title:'Editar tarefa', fields:tFields(), values:r, onSave:function(d){ store.update('tarefas',id,d); toast('Atualizado'); renderTarefas(); }, onDelete:function(){ store.remove('tarefas',id); toast('Excluído'); renderSidebar(); renderTarefas(); }}); }
  }

  /* ============ AGENDA ============ */
  function renderAgenda(){
    setHead('Agenda', store.get('eventos').length);
    addBtn('Novo evento', novoE);
    var eventos=store.get('eventos').slice().sort(function(a,b){return (a.data+a.hora).localeCompare(b.data+b.hora);});
    if (!eventos.length){ viewEl.innerHTML=emptyState(IC.agenda,'Agenda vazia','Marque ensaios, reuniões e prazos.','Novo evento'); var b=viewEl.querySelector('.btn-primary'); if(b)b.addEventListener('click',novoE); return; }
    // agrupa por data
    var grupos={}; eventos.forEach(function(e){ (grupos[e.data]=grupos[e.data]||[]).push(e); });
    var html=banner();
    Object.keys(grupos).sort().forEach(function(dia){
      html+='<div class="agenda-day"><div class="agenda-date">'+esc(fmtDia(dia))+(dia===hoje()?' <span class="ad-weak">· hoje</span>':'')+'</div>'+
        grupos[dia].map(function(e){return '<div class="evt" data-id="'+e.id+'" style="--ec:var(--c-teal)"><div class="evt-time">'+esc(e.hora||'—')+'</div><div class="evt-main"><div class="evt-title">'+esc(e.titulo)+'</div><div class="evt-sub">'+esc(e.tipo||'')+(e.cliente?' · '+esc(e.cliente):'')+'</div></div></div>';}).join('')+'</div>';
    });
    viewEl.innerHTML=html;
    viewEl.querySelectorAll('.evt').forEach(function(el){ el.addEventListener('click',function(){ editarE(el.getAttribute('data-id')); }); });

    function eFields(){ var cli=store.get('clientes').map(function(c){return c.empresa;});
      return [ {name:'titulo',label:'Título',col2:true},
        {name:'tipo',label:'Tipo',type:'select',options:['Reunião','Ensaio','Gravação','Entrega','Prazo','Outro']},
        {name:'cliente',label:'Cliente',type:'select',options:[''].concat(cli)},
        {name:'data',label:'Data',type:'date'},{name:'hora',label:'Hora',type:'time'},
        {name:'obs',label:'Observações',type:'textarea',col2:true} ]; }
    function novoE(){ openForm({title:'Novo evento', fields:eFields(), values:{data:hoje()}, onSave:function(d){ store.add('eventos',d); toast('Evento criado'); renderSidebar(); renderAgenda(); }}); }
    function editarE(id){ var r=null,a=store.get('eventos'); for(var i=0;i<a.length;i++) if(a[i].id===id) r=a[i]; if(!r)return;
      openForm({title:'Editar evento', fields:eFields(), values:r, onSave:function(d){ store.update('eventos',id,d); toast('Atualizado'); renderAgenda(); }, onDelete:function(){ store.remove('eventos',id); toast('Excluído'); renderSidebar(); renderAgenda(); }}); }
  }

  /* ============ FINANCEIRO ============ */
  function renderFinanceiro(){
    setHead('Financeiro', store.get('financeiro').length);
    addBtn('Novo lançamento', novoF);
    var fin=store.get('financeiro').slice().sort(function(a,b){return (b.data||'').localeCompare(a.data||'');});
    var recebido=fin.filter(function(f){return f.tipo==='recebido';}).reduce(function(s,f){return s+(Number(f.valor)||0);},0);
    var aReceber=fin.filter(function(f){return f.tipo==='a_receber';}).reduce(function(s,f){return s+(Number(f.valor)||0);},0);

    var summary='<div class="fin-summary">'+
      '<div class="kpi" style="--kpi-c:var(--c-green)"><div class="kpi-label">Recebido</div><div class="kpi-value">'+moneyFmt(recebido)+'</div></div>'+
      '<div class="kpi" style="--kpi-c:var(--c-amber)"><div class="kpi-label">A receber</div><div class="kpi-value">'+moneyFmt(aReceber)+'</div></div>'+
      '<div class="kpi" style="--kpi-c:var(--accent)"><div class="kpi-label">Total previsto</div><div class="kpi-value">'+moneyFmt(recebido+aReceber)+'</div></div>'+
    '</div>';

    if (!fin.length){ viewEl.innerHTML=summary+emptyState(IC.financ,'Sem lançamentos','Registre entradas a receber e recebidas.','Novo lançamento'); var b=viewEl.querySelector('.empty-state .btn-primary'); if(b)b.addEventListener('click',novoF); return; }
    viewEl.innerHTML=banner()+summary+'<div class="table-wrap"><div class="table-scroll"><table class="data-table"><thead><tr><th>Descrição</th><th class="hide-sm">Cliente</th><th>Valor</th><th>Situação</th><th class="hide-sm">Data</th></tr></thead><tbody>'+
      fin.map(function(f){var rec=f.tipo==='recebido'; return '<tr data-id="'+f.id+'"><td><div class="cell-name">'+esc(f.descricao)+'</div></td><td class="hide-sm muted">'+esc(f.cliente||'—')+'</td><td style="font-weight:600;color:'+(rec?'var(--c-green)':'var(--c-amber)')+'">'+moneyFmt(f.valor)+'</td><td><span class="pill"><span class="dot" style="background:'+(rec?'var(--c-green)':'var(--c-amber)')+'"></span>'+(rec?'Recebido':'A receber')+'</span></td><td class="hide-sm muted">'+(f.data?f.data.split('-').reverse().join('/'):'—')+'</td></tr>';}).join('')+'</tbody></table></div></div>';
    viewEl.querySelectorAll('tbody tr').forEach(function(tr){ tr.addEventListener('click',function(){ editarF(tr.getAttribute('data-id')); }); });

    function fFields(){ var cli=store.get('clientes').map(function(c){return c.empresa;});
      return [ {name:'descricao',label:'Descrição',col2:true},
        {name:'cliente',label:'Cliente',type:'select',options:[''].concat(cli)},
        {name:'valor',label:'Valor (R$)',type:'number'},
        {name:'tipo',label:'Situação',type:'select',options:[{value:'a_receber',label:'A receber'},{value:'recebido',label:'Recebido'}]},
        {name:'data',label:'Data',type:'date'} ]; }
    function novoF(){ openForm({title:'Novo lançamento', fields:fFields(), values:{data:hoje(),tipo:'a_receber'}, onSave:function(d){ store.add('financeiro',d); toast('Lançamento criado'); renderSidebar(); renderFinanceiro(); }}); }
    function editarF(id){ var r=null,a=store.get('financeiro'); for(var i=0;i<a.length;i++) if(a[i].id===id) r=a[i]; if(!r)return;
      openForm({title:'Editar lançamento', fields:fFields(), values:r, onSave:function(d){ store.update('financeiro',id,d); toast('Atualizado'); renderFinanceiro(); }, onDelete:function(){ store.remove('financeiro',id); toast('Excluído'); renderSidebar(); renderFinanceiro(); }}); }
  }

  /* ============ ORÇAMENTOS ============ */
  function renderOrcamentos(){
    setHead('Orçamentos', store.get('orcamentos').length);
    addBtn('Novo orçamento', novoO);
    var lista=store.get('orcamentos').slice().sort(function(a,b){return (b.data||'').localeCompare(a.data||'');});
    var soma=function(st){ return lista.filter(function(o){return o.status===st;}).reduce(function(s,o){return s+(Number(o.valor)||0);},0); };
    var resumo='<div class="fin-summary">'+
      '<div class="kpi" style="--kpi-c:var(--c-blue)"><div class="kpi-label">Enviados</div><div class="kpi-value">'+moneyFmt(soma('enviado'))+'</div><div class="kpi-sub">aguardando resposta</div></div>'+
      '<div class="kpi" style="--kpi-c:var(--c-green)"><div class="kpi-label">Aceitos</div><div class="kpi-value">'+moneyFmt(soma('aceito'))+'</div><div class="kpi-sub">fechado</div></div>'+
      '<div class="kpi" style="--kpi-c:var(--accent)"><div class="kpi-label">Taxa de aceite</div><div class="kpi-value">'+(function(){var e=lista.filter(function(o){return o.status==='aceito'||o.status==='recusado';}).length;var a=lista.filter(function(o){return o.status==='aceito';}).length;return e?Math.round(a/e*100)+'%':'—';})()+'</div><div class="kpi-sub">aceitos vs respondidos</div></div>'+
    '</div>';
    if(!lista.length){ viewEl.innerHTML=resumo+emptyState(IC.orcamento,'Nenhum orçamento','Crie propostas e acompanhe o aceite.','Novo orçamento'); var b=viewEl.querySelector('.empty-state .btn-primary'); if(b)b.addEventListener('click',novoO); return; }
    viewEl.innerHTML=banner()+resumo+'<div class="table-wrap"><div class="table-scroll"><table class="data-table"><thead><tr><th>Proposta</th><th class="hide-sm">Cliente</th><th>Valor</th><th>Status</th><th class="hide-sm">Validade</th></tr></thead><tbody>'+
      lista.map(function(o){ return '<tr data-id="'+o.id+'"><td><div class="cell-name">'+esc(o.titulo||'—')+'</div><div class="cell-sub">'+esc((o.descricao||'').slice(0,60))+'</div></td>'+
        '<td class="hide-sm muted">'+esc(o.cliente||'—')+'</td>'+
        '<td style="font-weight:600">'+(o.valor?moneyFmt(o.valor):'—')+'</td>'+
        '<td>'+pill(ST.orcamentos,o.status||'rascunho')+'</td>'+
        '<td class="hide-sm muted">'+(o.validade?o.validade.split('-').reverse().join('/'):'—')+'</td></tr>'; }).join('')+
      '</tbody></table></div></div>';
    viewEl.querySelectorAll('tbody tr').forEach(function(tr){ tr.addEventListener('click',function(){ editarO(tr.getAttribute('data-id')); }); });

    function oFields(){ var cli=store.get('clientes').map(function(c){return c.empresa;});
      return [ {name:'titulo',label:'Título da proposta',col2:true},
        {name:'cliente',label:'Cliente',type:'select',options:[''].concat(cli)},
        {name:'valor',label:'Valor (R$)',type:'number'},
        {name:'status',label:'Status',type:'select',options:ST.orcamentos.map(function(s){return {value:s.key,label:s.label};})},
        {name:'validade',label:'Válido até',type:'date'},
        {name:'descricao',label:'Escopo / descrição',type:'textarea',col2:true} ]; }
    function comIA(valores){
      var form=document.getElementById('os-form'); if(!form) return;
      var alvo=form.elements['descricao'];
      var antes=alvo.value; alvo.value='Gerando proposta com a IA…'; alvo.disabled=true;
      chamarIA('orcamento',{empresa:form.elements['cliente'].value,interesse:form.elements['titulo'].value,pedido:antes||'Monte o escopo desta proposta.'})
        .then(function(t){ alvo.value=t; alvo.disabled=false; toast('Proposta gerada'); })
        .catch(function(e){ alvo.value=antes; alvo.disabled=false; toast(String(e).slice(0,60)); });
    }
    function abrirForm(titulo, valores, onSave, onDelete){
      openForm({title:titulo, fields:oFields(), values:valores, onSave:onSave, onDelete:onDelete});
      var acts=document.querySelector('#os-form .modal-actions');
      if(acts){ var b=document.createElement('button'); b.type='button'; b.className='btn-ghost'; b.textContent='Gerar com IA';
        b.addEventListener('click',function(){ comIA(valores); }); acts.appendChild(b); }
    }
    function novoO(){ abrirForm('Novo orçamento',{status:'rascunho',data:hoje()},function(d){ d.data=hoje(); store.add('orcamentos',d); toast('Orçamento criado'); renderSidebar(); renderOrcamentos(); }); }
    function editarO(id){ var r=null,a=store.get('orcamentos'); for(var i=0;i<a.length;i++) if(a[i].id===id) r=a[i]; if(!r)return;
      abrirForm('Editar orçamento', r, function(d){ store.update('orcamentos',id,d); toast('Atualizado'); renderOrcamentos(); }, function(){ store.remove('orcamentos',id); toast('Excluído'); renderSidebar(); renderOrcamentos(); }); }
  }

  /* ============ EQUIPE ============ */
  function renderEquipe(){
    crudModule({
      key:'equipe', title:'Equipe', singular:'membro', icon:IC.equipe,
      emptyMsg:'Cadastre quem trabalha na agência.',
      fields:[ {name:'nome',label:'Nome'},{name:'funcao',label:'Função',placeholder:'Ex: Fotógrafo, Social Media'},
        {name:'email',label:'E-mail'},{name:'telefone',label:'Telefone'},
        {name:'status',label:'Status',type:'select',options:ST.equipe.map(function(s){return {value:s.key,label:s.label};})},
        {name:'obs',label:'Observações',type:'textarea',col2:true} ],
      head:[{label:'Membro'},{label:'Função',hide:true},{label:'Status'},{label:'Contato',hide:true}],
      row:function(m){ return '<td><div class="cell-main"><span class="avatar">'+esc(iniciais(m.nome))+'</span><div><div class="cell-name">'+esc(m.nome)+'</div><div class="cell-sub">'+esc(m.email||'')+'</div></div></div></td>'+
        '<td class="hide-sm"><span class="chip">'+esc(m.funcao||'—')+'</span></td>'+
        '<td>'+pill(ST.equipe,m.status||'ativo')+'</td>'+
        '<td class="hide-sm muted">'+esc(m.telefone||'—')+'</td>'; }
    });
  }

  /* ============ ARQUIVOS ============ */
  function renderArquivos(){
    var cli=store.get('clientes').map(function(c){return c.empresa;});
    var proj=store.get('projetos').map(function(p){return p.nome;});
    crudModule({
      key:'arquivos', title:'Arquivos', singular:'arquivo', icon:IC.arquivos,
      emptyMsg:'Guarde links de drives, pastas, contratos e entregas.',
      fields:[ {name:'nome',label:'Nome',col2:true},
        {name:'link',label:'Link (Drive, Dropbox, etc.)',col2:true,placeholder:'https://…'},
        {name:'tipo',label:'Tipo',type:'select',options:['Contrato','Briefing','Fotos','Vídeos','Artes','Entrega','Outro']},
        {name:'cliente',label:'Cliente',type:'select',options:[''].concat(cli)},
        {name:'projeto',label:'Projeto',type:'select',options:[''].concat(proj)},
        {name:'obs',label:'Observações',type:'textarea',col2:true} ],
      head:[{label:'Arquivo'},{label:'Tipo',hide:true},{label:'Cliente',hide:true},{label:'Projeto',hide:true},{label:''}],
      row:function(f){ return '<td><div class="cell-name">'+esc(f.nome)+'</div><div class="cell-sub">'+esc((f.obs||'').slice(0,50))+'</div></td>'+
        '<td class="hide-sm"><span class="chip">'+esc(f.tipo||'—')+'</span></td>'+
        '<td class="hide-sm muted">'+esc(f.cliente||'—')+'</td>'+
        '<td class="hide-sm muted">'+esc(f.projeto||'—')+'</td>'+
        '<td>'+(f.link?'<a class="btn-ghost" href="'+esc(f.link)+'" target="_blank" rel="noopener" data-stop>Abrir</a>':'<span class="muted">—</span>')+'</td>'; }
    });
  }

  /* ============ STUDIO SETTE HOME (chat com ações) ============ */
  var homeHist=[];
  var SUGESTOES=[
    'Quanto faturamos esse mês e como se compara com o anterior?',
    'Adicione o cliente Padaria Aurora, contato Marina, instagram @padariaaurora',
    'Quais leads estão parados e o que eu faço com eles?',
    'Escreva um post para o Instagram sobre nosso serviço de fotografia'
  ];
  function homeSystem(){
    var c=cfgGet();
    return 'Você é o assistente do '+(c.agencia||'Studio Sette')+', agência de marketing e fotografia em São Caetano do Sul. '+
      'Responde em português do Brasil, de forma prática e objetiva.\n\n'+
      'CONTEXTO ATUAL DO NEGÓCIO:\n'+
      '- Leads no CRM: '+LEADS.length+' (novos: '+LEADS.filter(function(l){return (l.status||'novo')==='novo';}).length+')\n'+
      '- Clientes: '+store.get('clientes').length+'\n'+
      '- Projetos: '+store.get('projetos').length+'\n'+
      '- Tarefas abertas: '+store.get('tarefas').filter(function(t){return t.status!=='feito';}).length+'\n'+
      '- Receita recebida: '+moneyFmt(store.get('financeiro').filter(function(f){return f.tipo==='recebido';}).reduce(function(s,f){return s+(Number(f.valor)||0);},0))+'\n\n'+
      'VOCÊ PODE EXECUTAR AÇÕES. Quando o usuário pedir para criar/adicionar algo, responda normalmente E inclua no FINAL um bloco JSON exatamente neste formato:\n'+
      '```acao\n{"tipo":"criar_cliente","dados":{"empresa":"","contato":"","email":"","telefone":"","instagram":"","site":"","servicos":"","status":"ativo"}}\n```\n'+
      'Tipos disponíveis: criar_cliente, criar_tarefa (dados: titulo, responsavel, prazo, prioridade), criar_lead (dados: empresa, dono, nicho, interesse), criar_projeto (dados: nome, cliente, tipo, valor, prazo).\n'+
      'Só inclua o bloco se o usuário realmente pediu para criar algo. Preencha só o que ele informou; deixe o resto vazio.';
  }
  function executarAcao(json){
    try {
      var a=JSON.parse(json);
      if(a.tipo==='criar_cliente'){ store.add('clientes',Object.assign({status:'ativo'},a.dados||{})); return '✅ Cliente "'+(a.dados.empresa||'—')+'" adicionado em Clientes.'; }
      if(a.tipo==='criar_tarefa'){ store.add('tarefas',Object.assign({status:'afazer',prioridade:'media'},a.dados||{})); return '✅ Tarefa "'+(a.dados.titulo||'—')+'" criada em Tarefas.'; }
      if(a.tipo==='criar_projeto'){ store.add('projetos',Object.assign({status:'briefing'},a.dados||{})); return '✅ Projeto "'+(a.dados.nome||'—')+'" criado em Projetos.'; }
      if(a.tipo==='criar_lead'){ store.add('leads_local',a.dados||{}); return '✅ Lead anotado (o CRM oficial fica no Supabase).'; }
    } catch(e){ return null; }
    return null;
  }
  var PASTAS=['Comercial','Marketing','Financeiro','Projetos','Criação'];
  var MODELOS=[
    {id:'llama-3.3-70b-versatile', n:'Llama 3.3 70B'},
    {id:'llama-3.1-8b-instant',    n:'Llama 3.1 8B (rápido)'},
    {id:'openai/gpt-oss-120b',     n:'GPT-OSS 120B'}
  ];
  var convId=null, filtroPasta='', anexo=null;

  function convs(){ return store.get('conversas'); }
  function convAtual(){ var a=convs(); for(var i=0;i<a.length;i++) if(a[i].id===convId) return a[i]; return null; }
  function salvarConv(){
    var c=convAtual();
    if(c){ store.update('conversas', convId, {msgs:homeHist, titulo:c.titulo||tituloDe(homeHist)}); }
    else if(homeHist.length){
      var novo=store.add('conversas',{titulo:tituloDe(homeHist), pasta:'', msgs:homeHist});
      convId=novo.id;
    }
  }
  function tituloDe(h){ for(var i=0;i<h.length;i++) if(h[i].role==='user') return h[i].content.slice(0,42); return 'Nova conversa'; }

  function renderHome(){
    setHead('Studio Sette Home', null);
    var c=cfgGet();
    var lista=convs().slice(); // store.add já insere a mais recente primeiro
    if(filtroPasta) lista=lista.filter(function(x){return x.pasta===filtroPasta;});
    var chips=[
      {ic:IC.leads,    txt:'CRM · <strong>'+LEADS.length+'</strong> leads'},
      {ic:IC.money,    txt:'Financeiro · <strong>'+store.get('financeiro').length+'</strong> lançamentos'},
      {ic:IC.clientes, txt:'Clientes · <strong>'+store.get('clientes').length+'</strong>'},
      {ic:IC.projetos, txt:'Projetos · <strong>'+store.get('projetos').length+'</strong> ativos'}
    ];
    var modelo=c.modelo||MODELOS[0].id;

    viewEl.innerHTML =
    '<div class="home2">'+
      '<aside class="conv-side"><div class="conv-side-body">'+
        '<button class="btn-primary conv-new" id="cv-nova"><svg viewBox="0 0 24 24" class="ic" style="width:16px;height:16px">'+IC.plus+'</svg>Nova conversa</button>'+
        '<div class="conv-sec">Pastas</div>'+
        PASTAS.map(function(p){
          var n=convs().filter(function(x){return x.pasta===p;}).length;
          return '<button class="conv-item'+(filtroPasta===p?' on':'')+'" data-pasta="'+esc(p)+'">'+
            '<svg viewBox="0 0 24 24" class="ic"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>'+
            '<span class="t">'+esc(p)+'</span><span class="n">'+n+'</span></button>';
        }).join('')+
        (filtroPasta? '<button class="conv-item" data-pasta=""><span class="t" style="color:var(--accent-light)">← Todas</span></button>':'')+
        '<div class="conv-sec" style="margin-top:1rem">Recentes</div>'+
        (lista.length? lista.map(function(x){
          return '<button class="conv-item'+(convId===x.id?' on':'')+'" data-conv="'+x.id+'">'+
            '<svg viewBox="0 0 24 24" class="ic"><path d="M20 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/></svg>'+
            '<span class="t">'+esc(x.titulo||'Conversa')+'</span></button>';
        }).join('') : '<div class="rail-empty" style="padding:.4rem .5rem">Nenhuma conversa ainda.</div>')+
      '</div>'+
      '<div class="conv-foot"><svg viewBox="0 0 24 24" class="ic">'+IC.clock+'</svg>Contexto ao vivo: '+(LEADS.length+store.get('clientes').length+store.get('projetos').length)+' registros da plataforma</div>'+
      '</aside>'+

      '<div class="home2-main">'+
        '<div class="home2-top">'+
          '<div class="model-sel"><svg viewBox="0 0 24 24" class="ic">'+IC.centralia+'</svg>'+
            '<select id="cv-modelo">'+MODELOS.map(function(m){return '<option value="'+m.id+'"'+(modelo===m.id?' selected':'')+'>'+m.n+'</option>';}).join('')+'</select></div>'+
          chips.map(function(x){ return '<div class="home-chip"><svg viewBox="0 0 24 24" class="ic">'+x.ic+'</svg>'+x.txt+'</div>'; }).join('')+
        '</div>'+
        '<div class="home2-scroll" id="cv-scroll">'+
          '<div class="home2-vazio" id="cv-vazio">'+
            '<div class="home-badge"><img src="assets/logo-selo.png" alt="Studio Sette"></div>'+
            '<div class="home-hero" style="padding-top:0"><h1>Como posso ajudar a agência hoje?</h1>'+
            '<p>Tenho o contexto do seu negócio: CRM, clientes, projetos, tarefas e financeiro. Posso analisar, criar e <strong>executar ações</strong> por você.</p></div>'+
            '<div class="home-sugs">'+SUGESTOES.map(function(s){ return '<button class="home-sug" data-sug="'+esc(s)+'"><svg viewBox="0 0 24 24" class="ic">'+IC.criativos+'</svg>'+esc(s)+'</button>'; }).join('')+'</div>'+
          '</div>'+
          '<div class="home2-msgs" id="cv-msgs"></div>'+
        '</div>'+
        '<div class="chat-box2">'+
          '<textarea id="home-in" rows="1" placeholder="Pergunte, peça uma análise ou mande a IA executar uma ação…"></textarea>'+
          '<div class="linha"><div style="display:flex;align-items:center;gap:.6rem">'+
            '<button class="chat-anexo" id="cv-anexo" title="Anexar arquivo de texto"><svg viewBox="0 0 24 24" class="ic"><path d="M21 12.5 12.8 20.7a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 1 1 4.7 4.7l-8.4 8.4a1.7 1.7 0 0 1-2.4-2.4l7.7-7.7"/></svg></button>'+
            '<span id="cv-anexo-tag"></span></div>'+
            '<button class="chat-send" id="home-send" title="Enviar"><svg viewBox="0 0 24 24" class="ic"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>'+
          '</div>'+
          '<input type="file" id="cv-file" accept=".txt,.md,.csv,.json" hidden>'+
        '</div>'+
        '<p class="muted" style="font-size:.76rem;text-align:center;margin-top:.6rem">A IA lê o contexto real da plataforma (leads, clientes, projetos, tarefas, financeiro) e cria registros de verdade.</p>'+
      '</div>'+
    '</div>';

    var msgs=document.getElementById('cv-msgs'), vazio=document.getElementById('cv-vazio'),
        scroll=document.getElementById('cv-scroll'), inp=document.getElementById('home-in');
    function pintar(){
      vazio.style.display = homeHist.length? 'none':'';
      msgs.innerHTML = homeHist.map(function(m){ return '<div class="msg '+(m.role==='user'?'eu':(m.acao?'msg-acao':'ia'))+'">'+esc(m.content)+'</div>'; }).join('');
      scroll.scrollTop=scroll.scrollHeight;
    }
    function enviar(txt){
      if(!txt) return;
      if(anexo){ txt += '\n\n[Arquivo anexado: '+anexo.nome+']\n'+anexo.conteudo.slice(0,6000); anexo=null; document.getElementById('cv-anexo-tag').innerHTML=''; }
      homeHist.push({role:'user',content:txt}); homeHist.push({role:'assistant',content:'…'}); pintar();
      var hist=homeHist.filter(function(m){return !m.acao;}).slice(0,-1);
      chatIA([{role:'system',content:homeSystem()}].concat(hist.map(function(m){return {role:m.role,content:m.content};}))).then(function(t){
        var bloco=/```acao\s*([\s\S]*?)```/.exec(t);
        var limpo=t.replace(/```acao[\s\S]*?```/,'').trim();
        homeHist[homeHist.length-1]={role:'assistant',content:limpo||'Feito.'};
        if(bloco){ var r=executarAcao(bloco[1].trim()); if(r){ homeHist.push({role:'assistant',content:r,acao:true}); } }
        salvarConv(); pintar(); renderSidebar();
      }).catch(function(err){ homeHist[homeHist.length-1]={role:'assistant',content:'⚠️ '+String(err)}; pintar(); });
    }
    document.getElementById('home-send').addEventListener('click',function(){ var t=inp.value.trim(); inp.value=''; enviar(t); });
    inp.addEventListener('keydown',function(e){ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); var t=inp.value.trim(); inp.value=''; enviar(t); } });
    inp.addEventListener('input',function(){ inp.style.height='auto'; inp.style.height=Math.min(160,inp.scrollHeight)+'px'; });
    viewEl.querySelectorAll('[data-sug]').forEach(function(b){ b.addEventListener('click',function(){ enviar(b.getAttribute('data-sug')); }); });
    document.getElementById('cv-nova').addEventListener('click',function(){ salvarConv(); homeHist=[]; convId=null; renderHome(); });
    document.getElementById('cv-modelo').addEventListener('change',function(){ var a=cfgGet(); a.modelo=this.value; cfgSet(a); toast('Modelo: '+this.options[this.selectedIndex].text); });
    viewEl.querySelectorAll('[data-pasta]').forEach(function(b){ b.addEventListener('click',function(){ filtroPasta=b.getAttribute('data-pasta'); renderHome(); }); });
    viewEl.querySelectorAll('[data-conv]').forEach(function(b){ b.addEventListener('click',function(){
      salvarConv(); convId=b.getAttribute('data-conv');
      var c2=convAtual(); homeHist=(c2&&c2.msgs)||[]; renderHome();
    }); });
    var fi=document.getElementById('cv-file');
    document.getElementById('cv-anexo').addEventListener('click',function(){ fi.click(); });
    fi.addEventListener('change',function(){ var f=fi.files[0]; if(!f) return;
      var rd=new FileReader(); rd.onload=function(){ anexo={nome:f.name,conteudo:String(rd.result)};
        document.getElementById('cv-anexo-tag').innerHTML='<span class="anexo-tag">📎 '+esc(f.name)+'</span>'; }; rd.readAsText(f); });
    pintar();
  }

  /* ============ WHATSAPP (aguardando integração) ============ */
  function renderWhatsApp(){
    setHead('WhatsApp', null);
    var cli=store.get('clientes');
    viewEl.innerHTML =
      '<div class="os-banner" style="border-color:rgba(224,168,56,.4)"><svg viewBox="0 0 24 24" class="ic" style="color:var(--c-amber)">'+IC.bolt+'</svg><strong>Integração pendente.</strong> Espelhar seu WhatsApp e enviar mensagens em grupo exige a <strong>WhatsApp Business API</strong> (paga) + um servidor rodando. Bibliotecas não-oficiais violam os termos e podem <strong>banir seu número</strong> — não recomendo. Abaixo, o que já dá pra fazer hoje.</div>'+
      '<div class="dash-grid"><div>'+
        '<div class="panel"><div class="panel-head"><h2>Disparo assistido (funciona hoje)</h2></div><div class="panel-body">'+
          '<p class="muted" style="font-size:.88rem;margin-bottom:.9rem">A IA escreve a mensagem e abre o WhatsApp Web com o texto pronto — você só confere e envia. Sem risco de ban, sem custo.</p>'+
          '<form id="wa-form"><div class="form-grid">'+
            '<div class="field col-2"><label>Tipo de mensagem</label><select id="wa-tipo"><option>Mensagem motivacional semanal</option><option>Aviso de novidade/promoção</option><option>Check-in com o cliente</option><option>Cobrança amigável</option></select></div>'+
            '<div class="field col-2"><label>Contexto / detalhe</label><textarea id="wa-ctx" placeholder="Ex: início de semana, tom leve, falar de consistência"></textarea></div>'+
          '</div><div class="modal-actions"><button type="submit" class="btn-primary" style="flex:1;justify-content:center">Gerar mensagem</button></div></form>'+
          '<div id="wa-out"></div>'+
        '</div></div>'+
      '</div><div>'+
        '<div class="rail-card"><h3><svg viewBox="0 0 24 24" class="ic">'+IC.clientes+'</svg>Abrir conversa</h3>'+
          (cli.length? cli.map(function(c){
            var tel=(c.telefone||'').replace(/\D/g,'');
            return '<div class="rail-item"><div class="ri-main">'+esc(c.empresa)+'<div class="ri-sub">'+esc(c.contato||'—')+'</div></div>'+
              (tel?'<a class="wa-btn" href="https://wa.me/55'+tel+'" target="_blank" rel="noopener">Abrir</a>':'<span class="muted" style="font-size:.75rem">sem telefone</span>')+'</div>';
          }).join('') : '<div class="rail-empty">Cadastre clientes com telefone em <strong>Clientes</strong>.</div>')+
        '</div>'+
        '<div class="rail-card"><h3><svg viewBox="0 0 24 24" class="ic">'+IC.bolt+'</svg>Para automatizar de verdade</h3>'+
          '<p class="muted" style="font-size:.83rem;line-height:1.6">Precisaria de: (1) conta na <strong>WhatsApp Business API</strong> via provedor (Twilio, 360dialog, Meta) — cobrado por conversa; (2) um <strong>servidor</strong> rodando 24h pra disparar sozinho. Quando quiser, eu monto.</p>'+
        '</div>'+
      '</div></div>';
    document.getElementById('wa-form').addEventListener('submit',function(e){
      e.preventDefault();
      var tipo=document.getElementById('wa-tipo').value, ctx=document.getElementById('wa-ctx').value.trim();
      var out=document.getElementById('wa-out');
      out.innerHTML='<div class="os-banner" style="margin-top:1rem"><svg viewBox="0 0 24 24" class="ic">'+IC.clock+'</svg>Escrevendo…</div>';
      chamarIA('conteudo',{tema:'clientes da agência no WhatsApp',pedido:tipo+'. '+ctx+'. Escreva UMA mensagem curta de WhatsApp, calorosa, no máximo 1 emoji. Devolva só a mensagem.'})
        .then(function(t){
          out.innerHTML='<div class="panel" style="margin-top:1rem"><div class="panel-body"><div style="white-space:pre-wrap;font-size:.9rem;line-height:1.55;color:var(--text-soft)">'+esc(t)+'</div>'+
            '<div class="modal-actions"><button class="btn-primary" id="wa-copy" style="flex:1;justify-content:center">Copiar</button><a class="btn-ghost" href="https://wa.me/?text='+encodeURIComponent(t)+'" target="_blank" rel="noopener">Abrir no WhatsApp</a></div></div></div>';
          document.getElementById('wa-copy').addEventListener('click',function(){ navigator.clipboard.writeText(t).then(function(){toast('Copiado');}); });
        }).catch(function(err){ out.innerHTML=avisoErro(esc(String(err))); });
    });
  }

  /* ============ TRÁFEGO PAGO ============ */
  function renderTrafego(){
    setHead('Tráfego Pago', null);
    var cli=store.get('clientes');
    viewEl.innerHTML =
      '<div class="os-banner"><svg viewBox="0 0 24 24" class="ic">'+IC.bolt+'</svg>Agente que monta <strong>estratégia de campanha e persona</strong> por cliente. Subir a campanha direto na Meta/Google exige integração com API + servidor — por enquanto ele te entrega o plano pronto pra colar no Gerenciador.</div>'+
      '<div class="panel" style="max-width:760px"><div class="panel-body">'+
        '<form id="tf-form"><div class="form-grid">'+
          '<div class="field"><label>Cliente</label><input id="tf-cli" list="tf-clis" placeholder="Nome do cliente"><datalist id="tf-clis">'+cli.map(function(c){return '<option value="'+esc(c.empresa)+'">';}).join('')+'</datalist></div>'+
          '<div class="field"><label>Plataforma</label><select id="tf-plat"><option>Meta (Instagram/Facebook)</option><option>Google Ads</option><option>Meta + Google</option></select></div>'+
          '<div class="field"><label>Objetivo</label><select id="tf-obj"><option>Gerar leads</option><option>Vendas</option><option>Reconhecimento de marca</option><option>Tráfego para o site</option><option>Movimento na loja</option></select></div>'+
          '<div class="field"><label>Verba mensal (R$)</label><input id="tf-verba" type="number" placeholder="1000"></div>'+
          '<div class="field"><label>Região</label><input id="tf-regiao" placeholder="Ex: São Caetano do Sul + 10km"></div>'+
          '<div class="field"><label>Entregar</label><select id="tf-tipo"><option>Estratégia completa + persona</option><option>Só a persona do cliente</option><option>Estrutura de campanha (conjuntos/anúncios)</option><option>Textos dos anúncios</option></select></div>'+
          '<div class="field col-2"><label>Contexto (por quê, diferencial, o que já tentou)</label><textarea id="tf-ctx" placeholder="Ex: padaria de bairro, quer encher o café da manhã de segunda a sexta…"></textarea></div>'+
        '</div><div class="modal-actions"><button type="submit" class="btn-primary" style="flex:1;justify-content:center"><svg viewBox="0 0 24 24" class="ic" style="width:16px;height:16px">'+IC.trafego+'</svg>Gerar estratégia</button></div></form>'+
        '<div id="tf-out"></div>'+
      '</div></div>';
    document.getElementById('tf-form').addEventListener('submit',function(e){
      e.preventDefault();
      var g=function(id){return document.getElementById(id).value.trim();};
      var out=document.getElementById('tf-out');
      out.innerHTML='<div class="os-banner" style="margin-top:1rem"><svg viewBox="0 0 24 24" class="ic">'+IC.clock+'</svg>Montando a estratégia…</div>';
      var pedido='Monte: '+g('tf-tipo')+'.\nCliente: '+g('tf-cli')+'\nPlataforma: '+g('tf-plat')+'\nObjetivo: '+g('tf-obj')+
        '\nVerba mensal: R$ '+(g('tf-verba')||'a definir')+'\nRegião: '+g('tf-regiao')+'\nContexto: '+g('tf-ctx')+
        '\n\nSeja específico e prático: inclua persona (dor, desejo, objeção), segmentação, estrutura de campanha, sugestão de criativos e distribuição da verba. Formate com títulos.';
      chamarIA('orcamento',{empresa:g('tf-cli'),interesse:'Tráfego pago — '+g('tf-plat'),pedido:pedido})
        .then(function(t){
          out.innerHTML='<div class="panel" style="margin-top:1rem"><div class="panel-head"><h2>Estratégia</h2><button class="link" id="tf-copy">Copiar</button></div><div class="panel-body"><div style="white-space:pre-wrap;font-size:.9rem;line-height:1.6;color:var(--text-soft)">'+esc(t)+'</div></div></div>';
          document.getElementById('tf-copy').addEventListener('click',function(){ navigator.clipboard.writeText(t).then(function(){toast('Copiado');}); });
        }).catch(function(err){ out.innerHTML=avisoErro(esc(String(err))); });
    });
  }

  /* ============ ADMIN (integrações + config) ============ */
  function renderAdmin(){
    setHead('Admin', null);
    var c=cfgGet();
    var integr=[
      {n:'Groq (IA)', d:'Motor dos agentes e do Home', ok:!!chaveIA(), como:'Cole a chave abaixo — grátis em console.groq.com/keys'},
      {n:'Supabase', d:'Banco dos leads + login', ok:true, como:'Já conectado'},
      {n:'OpenStreetMap', d:'Prospecção de negócios', ok:true, como:'Grátis, sem chave'},
      {n:'Google Drive', d:'Arquivos sincronizados', ok:false, como:'Precisa de OAuth + servidor'},
      {n:'Google Calendar', d:'Agenda sincronizada', ok:false, como:'Precisa de OAuth + servidor'},
      {n:'Meta (Instagram)', d:'Postar e subir campanhas', ok:false, como:'Precisa de app na Meta + revisão + servidor'},
      {n:'WhatsApp Business API', d:'Disparo automático', ok:false, como:'Provedor pago (Twilio/360dialog) + servidor'}
    ];
    viewEl.innerHTML =
      '<div class="dash-grid"><div>'+
        '<div class="panel"><div class="panel-head"><h2>Integrações</h2></div><div class="panel-body">'+
          integr.map(function(i){
            return '<div class="rail-item"><span class="ri-dot" style="background:'+(i.ok?'var(--c-green)':'var(--text-muted)')+'"></span>'+
              '<div class="ri-main"><strong>'+esc(i.n)+'</strong> <span class="pill" style="margin-left:.4rem;font-size:.7rem">'+(i.ok?'conectado':'pendente')+'</span>'+
              '<div class="ri-sub">'+esc(i.d)+' · '+esc(i.como)+'</div></div></div>';
          }).join('')+
        '</div></div>'+
        '<div class="panel"><div class="panel-head"><h2>Dados da agência</h2></div><div class="panel-body">'+
          '<form id="ad-form"><div class="form-grid">'+
            '<div class="field col-2"><label>Nome da agência</label><input name="agencia" value="'+esc(c.agencia||'Studio Sette')+'"></div>'+
            '<div class="field"><label>WhatsApp</label><input name="whatsapp" value="'+esc(c.whatsapp||'11954324201')+'"></div>'+
            '<div class="field"><label>Instagram</label><input name="instagram" value="'+esc(c.instagram||'@_studiosette')+'"></div>'+
            '<div class="field col-2"><label>Chave do Groq (IA)</label><input name="groq_key" type="password" value="'+esc(c.groq_key||'')+'" placeholder="gsk_..."></div>'+
          '</div><div class="modal-actions"><button type="submit" class="btn-primary" style="flex:1;justify-content:center">Salvar</button><button type="button" class="btn-ghost" id="ad-test">Testar IA</button></div>'+
          '<div id="ad-out"></div></form>'+
        '</div></div>'+
      '</div><div>'+
        '<div class="rail-card"><h3><svg viewBox="0 0 24 24" class="ic">'+IC.bolt+'</svg>O que falta pra integrar</h3>'+
          '<p class="muted" style="font-size:.84rem;line-height:1.6">Drive, Calendar, Meta e WhatsApp precisam de um <strong>servidor</strong> (as chaves não podem ficar no navegador) e, em alguns casos, de <strong>plano pago</strong>. Hoje a plataforma roda 100% no navegador e sem custo. Quando quiser dar esse passo, eu monto o backend.</p>'+
        '</div>'+
      '</div></div>';
    var form=document.getElementById('ad-form');
    form.addEventListener('submit',function(e){ e.preventDefault();
      var novo=cfgGet(); ['agencia','whatsapp','instagram','groq_key'].forEach(function(k){ novo[k]=form.elements[k].value.trim(); });
      cfgSet(novo); toast('Salvo ✓'); renderAdmin();
    });
    document.getElementById('ad-test').addEventListener('click',function(){
      var out=document.getElementById('ad-out');
      var k=form.elements['groq_key'].value.trim(); if(k){ var a=cfgGet(); a.groq_key=k; cfgSet(a); }
      out.innerHTML='<div class="os-banner" style="margin-top:1rem"><svg viewBox="0 0 24 24" class="ic">'+IC.clock+'</svg>Testando…</div>';
      chamarIA('atendimento',{pedido:'Responda apenas: conexão OK'})
        .then(function(t){ out.innerHTML='<div class="os-banner" style="margin-top:1rem;border-color:rgba(53,192,106,.4);color:var(--c-green)"><svg viewBox="0 0 24 24" class="ic" style="color:var(--c-green)">'+IC.bolt+'</svg>IA funcionando ✓</div>'; })
        .catch(function(e){ out.innerHTML=avisoErro(esc(String(e))); });
    });
  }

  /* ============ MARKETING ============ */
  function renderMarketing(){
    var cli=store.get('clientes').map(function(c){return c.empresa;});
    crudModule({
      key:'marketing', title:'Marketing', singular:'conteúdo', icon:IC.marketing,
      emptyMsg:'Planeje posts, campanhas e conteúdos dos clientes.',
      sort:function(a,b){ return (a.data||'').localeCompare(b.data||''); },
      fields:[ {name:'titulo',label:'Título / pauta',col2:true},
        {name:'cliente',label:'Cliente',type:'select',options:[''].concat(cli)},
        {name:'canal',label:'Canal',type:'select',options:['Instagram','Facebook','TikTok','Google','YouTube','LinkedIn','Outro']},
        {name:'tipo',label:'Tipo',type:'select',options:['Post','Reels','Story','Carrossel','Campanha','Anúncio','Vídeo']},
        {name:'status',label:'Status',type:'select',options:ST.marketing.map(function(s){return {value:s.key,label:s.label};})},
        {name:'data',label:'Data de publicação',type:'date'},
        {name:'obs',label:'Briefing / legenda',type:'textarea',col2:true} ],
      head:[{label:'Conteúdo'},{label:'Cliente',hide:true},{label:'Canal',hide:true},{label:'Status'},{label:'Data',hide:true}],
      row:function(m){ return '<td><div class="cell-name">'+esc(m.titulo)+'</div><div class="cell-sub">'+esc(m.tipo||'')+'</div></td>'+
        '<td class="hide-sm muted">'+esc(m.cliente||'—')+'</td>'+
        '<td class="hide-sm"><span class="chip">'+esc(m.canal||'—')+'</span></td>'+
        '<td>'+pill(ST.marketing,m.status||'ideia')+'</td>'+
        '<td class="hide-sm muted">'+(m.data?m.data.split('-').reverse().slice(0,2).join('/'):'—')+'</td>'; }
    });
  }

  /* ============ ESTÚDIO DE CRIATIVOS ============ */
  var FORMATOS={ post:{n:'Post 1:1',w:1080,h:1080}, feed:{n:'Feed 4:5',w:1080,h:1350}, story:{n:'Story 9:16',w:1080,h:1920} };
  var FUNDOS=[
    {id:'rust',   n:'Rust',    css:'linear-gradient(140deg,#d66c22,#7a2f08)',  cores:['#d66c22','#7a2f08']},
    {id:'carvao', n:'Carvão',  css:'linear-gradient(140deg,#1c1c20,#0a0a0b)',  cores:['#1c1c20','#0a0a0b']},
    {id:'ambar',  n:'Âmbar',   css:'linear-gradient(140deg,#ec9a5c,#b8471f)',  cores:['#ec9a5c','#b8471f']},
    {id:'noite',  n:'Noite',   css:'linear-gradient(140deg,#1b2340,#080b17)',  cores:['#1b2340','#080b17']},
    {id:'verde',  n:'Verde',   css:'linear-gradient(140deg,#1f6b45,#08251a)',  cores:['#1f6b45','#08251a']},
    {id:'vinho',  n:'Vinho',   css:'linear-gradient(140deg,#7d2140,#2a0a16)',  cores:['#7d2140','#2a0a16']},
    {id:'areia',  n:'Areia',   css:'linear-gradient(140deg,#e8ded0,#c3ac8f)',  cores:['#e8ded0','#c3ac8f']},
    {id:'claro',  n:'Claro',   css:'linear-gradient(140deg,#ffffff,#e6e6ea)',  cores:['#ffffff','#e6e6ea']},
    {id:'preto',  n:'Preto',   css:'#0a0a0b', cores:['#0a0a0b','#0a0a0b']}
  ];
  function fundoById(id){ for(var i=0;i<FUNDOS.length;i++) if(FUNDOS[i].id===id) return FUNDOS[i]; return FUNDOS[0]; }
  var est = null;
  function estNovo(){ return { nome:'Novo criativo', formato:'post', fundo:'rust', cliente:'', referencia:'', refImg:'', elementos:[
    {id:uid(), tipo:'tag', x:70, y:70, w:300, h:72, texto:'Studio Sette', tamanho:32, cor:'#ffffff', corFundo:'rgba(255,255,255,0.16)'},
    {id:uid(), tipo:'texto', x:70, y:640, w:940, h:260, texto:'Clique para editar este título', tamanho:78, cor:'#ffffff', peso:800 }
  ], sel:null }; }

  function renderCriativos(){
    if(!est) est=estNovo();
    setHead('Criativos', null);
    var cli=store.get('clientes');
    var F=FORMATOS[est.formato], escala=Math.min(1, 430/F.w);
    var salvos=store.get('criativos');

    viewEl.innerHTML =
      '<div style="margin-bottom:.2rem"><h1 style="font-family:var(--font-display);font-size:1.5rem;font-weight:800">Estúdio de Criativos</h1>'+
      '<p class="muted" style="font-size:.88rem;margin-bottom:1rem">Descreva, a IA gera — depois clique em qualquer elemento para editar.</p></div>'+
      '<div class="est-top">'+
        '<select class="tb-select" id="es-formato">'+Object.keys(FORMATOS).map(function(k){return '<option value="'+k+'"'+(est.formato===k?' selected':'')+'>'+FORMATOS[k].n+'</option>';}).join('')+'</select>'+
        '<select class="tb-select" id="es-cliente"><option value="">— Sem cliente —</option>'+cli.map(function(c){return '<option'+(est.cliente===c.empresa?' selected':'')+'>'+esc(c.empresa)+'</option>';}).join('')+'</select>'+
        '<button class="btn-ghost" id="es-salvar">Salvar</button>'+
        '<button class="btn-primary" id="es-png">Exportar PNG</button>'+
        '<button class="btn-ghost" id="es-limpar">Novo</button>'+
      '</div>'+
      '<div class="est-ia"><svg viewBox="0 0 24 24" class="ic">'+IC.criativos+'</svg>'+
        '<input id="es-desc" placeholder="Descreva o criativo — ex.: &quot;Post de promoção 30% off no ensaio&quot; ou &quot;Lançamento do café de inverno&quot;">'+
        '<button class="btn-primary" id="es-gerar">Gerar criativo</button></div>'+
      '<div class="est-grid">'+
        '<div class="est-tools">'+
          '<button class="est-tool" data-add="texto" title="Texto"><svg viewBox="0 0 24 24" class="ic"><path d="M5 6h14M12 6v13M9 19h6"/></svg></button>'+
          '<button class="est-tool" data-add="tag" title="Selo/Tag"><svg viewBox="0 0 24 24" class="ic"><path d="M3 11.5V5a2 2 0 0 1 2-2h6.5L21 12.5 12.5 21z"/><circle cx="7.5" cy="7.5" r="1.2"/></svg></button>'+
          '<button class="est-tool" data-add="retangulo" title="Retângulo"><svg viewBox="0 0 24 24" class="ic"><rect x="4" y="6" width="16" height="12" rx="2"/></svg></button>'+
          '<button class="est-tool" data-add="circulo" title="Círculo"><svg viewBox="0 0 24 24" class="ic"><circle cx="12" cy="12" r="8"/></svg></button>'+
        '</div>'+
        '<div class="est-palco"><div class="est-art" id="es-art" style="width:'+(F.w*escala)+'px;height:'+(F.h*escala)+'px;background:'+fundoById(est.fundo).css+'"></div></div>'+
        '<div class="est-lado" id="es-lado"></div>'+
      '</div>'+
      (salvos.length? '<div class="panel" style="margin-top:1.3rem"><div class="panel-head"><h2>Biblioteca ('+salvos.length+')</h2></div><div class="panel-body"><div style="display:flex;gap:.6rem;flex-wrap:wrap">'+
        salvos.map(function(s){ var fu=s.elementos?fundoById(s.fundo).css:'var(--panel-2)';
          return '<button class="btn-ghost" data-abrir="'+s.id+'" style="flex-direction:column;align-items:flex-start;gap:.3rem;padding:.6rem"><span style="display:block;width:56px;height:56px;border-radius:6px;background:'+fu+'"></span><span style="font-size:.78rem">'+esc((s.nome||s.titulo||'—').slice(0,18))+'</span></button>'; }).join('')+
        '</div></div></div>' : '');

    var art=document.getElementById('es-art');
    function pintarArt(){
      art.style.background=fundoById(est.fundo).css;
      art.innerHTML=est.elementos.map(function(el){
        var st='left:'+(el.x*escala)+'px;top:'+(el.y*escala)+'px;width:'+(el.w*escala)+'px;height:'+(el.h*escala)+'px;';
        if(el.tipo==='texto') return '<div class="est-el texto'+(est.sel===el.id?' sel':'')+'" data-el="'+el.id+'" style="'+st+'color:'+el.cor+';font-family:var(--font-display);font-weight:'+(el.peso||800)+';font-size:'+(el.tamanho*escala)+'px;line-height:1.12">'+esc(el.texto)+'</div>';
        if(el.tipo==='tag') return '<div class="est-el texto'+(est.sel===el.id?' sel':'')+'" data-el="'+el.id+'" style="'+st+'background:'+el.corFundo+';color:'+el.cor+';border-radius:999px;justify-content:center;font-family:var(--font-display);font-weight:700;font-size:'+(el.tamanho*escala)+'px">'+esc(el.texto)+'</div>';
        if(el.tipo==='circulo') return '<div class="est-el'+(est.sel===el.id?' sel':'')+'" data-el="'+el.id+'" style="'+st+'background:'+el.corFundo+';border-radius:50%"></div>';
        return '<div class="est-el'+(est.sel===el.id?' sel':'')+'" data-el="'+el.id+'" style="'+st+'background:'+el.corFundo+';border-radius:'+((el.radius||0)*escala)+'px"></div>';
      }).join('');
      art.querySelectorAll('.est-el').forEach(function(d){
        d.addEventListener('pointerdown',function(ev){
          ev.preventDefault(); est.sel=d.getAttribute('data-el'); pintarLado(); pintarArt();
          var el=est.elementos.filter(function(x){return x.id===est.sel;})[0]; if(!el) return;
          var x0=ev.clientX, y0=ev.clientY, ex=el.x, ey=el.y;
          function mv(e2){ el.x=Math.round(ex+(e2.clientX-x0)/escala); el.y=Math.round(ey+(e2.clientY-y0)/escala); pintarArt(); }
          function up(){ document.removeEventListener('pointermove',mv); document.removeEventListener('pointerup',up); }
          document.addEventListener('pointermove',mv); document.addEventListener('pointerup',up);
        });
      });
    }
    function pintarLado(){
      var lado=document.getElementById('es-lado');
      var el=est.elementos.filter(function(x){return x.id===est.sel;})[0];
      if(el){
        lado.innerHTML='<div class="rail-card"><h3>Editar elemento</h3>'+
          (el.tipo==='texto'||el.tipo==='tag' ? '<div class="field"><label>Texto</label><textarea id="p-texto">'+esc(el.texto)+'</textarea></div>'+
            '<div class="form-grid"><div class="field"><label>Tamanho</label><input id="p-tam" type="number" value="'+el.tamanho+'"></div>'+
            '<div class="field"><label>Cor</label><input id="p-cor" type="color" value="'+(el.cor||'#ffffff')+'"></div></div>' : '')+
          (el.tipo==='retangulo'||el.tipo==='circulo'||el.tipo==='tag' ? '<div class="field"><label>Cor de fundo</label><input id="p-bg" type="color" value="'+(/^#/.test(el.corFundo)?el.corFundo:'#d66c22')+'"></div>' : '')+
          '<div class="form-grid"><div class="field"><label>Largura</label><input id="p-w" type="number" value="'+el.w+'"></div>'+
          '<div class="field"><label>Altura</label><input id="p-h" type="number" value="'+el.h+'"></div></div>'+
          '<div class="modal-actions"><button class="btn-danger" id="p-del" style="flex:1">Excluir elemento</button></div>'+
          '<p class="muted" style="font-size:.76rem;margin-top:.5rem">Arraste o elemento no palco pra mover. Clique fora pra voltar.</p></div>';
        var liga=function(id,campo,num){ var e=document.getElementById(id); if(!e)return; e.addEventListener('input',function(){ el[campo]=num?Number(e.value):e.value; pintarArt(); }); };
        liga('p-texto','texto'); liga('p-tam','tamanho',true); liga('p-cor','cor'); liga('p-bg','corFundo'); liga('p-w','w',true); liga('p-h','h',true);
        var d=document.getElementById('p-del'); if(d) d.addEventListener('click',function(){ est.elementos=est.elementos.filter(function(x){return x.id!==est.sel;}); est.sel=null; pintarArt(); pintarLado(); });
      } else {
        lado.innerHTML='<div class="rail-card"><h3>Criativo</h3>'+
          '<div class="field"><label>Nome</label><input id="p-nome" value="'+esc(est.nome)+'"></div>'+
          '<div class="field" style="margin-top:.7rem"><label>Fundo</label></div>'+
          '<div class="est-fundos">'+FUNDOS.map(function(f){ return '<div class="est-fundo'+(est.fundo===f.id?' sel':'')+'" data-fundo="'+f.id+'" title="'+f.n+'" style="background:'+f.css+'"></div>'; }).join('')+'</div>'+
          '<p class="muted" style="font-size:.76rem;margin-top:.6rem">Clique num elemento do palco pra editá-lo.</p></div>'+
        '<div class="rail-card"><h3><svg viewBox="0 0 24 24" class="ic">'+IC.criativos+'</svg>Identidade do cliente</h3>'+
          '<div class="field"><label>Referência de design (descreva o estilo)</label><textarea id="p-ref" placeholder="Ex: minimalista, tons terrosos, tipografia serifada, muito espaço em branco">'+esc(est.referencia||'')+'</textarea></div>'+
          '<div class="est-ref" id="p-refimg" style="margin-top:.6rem">'+(est.refImg? '<img src="'+est.refImg+'" alt="referência">' : '<span class="muted" style="font-size:.8rem">📎 Clique pra enviar uma imagem de referência</span>')+'</div>'+
          '<input type="file" id="p-file" accept="image/*" hidden>'+
          '<p class="muted" style="font-size:.75rem;margin-top:.5rem">A IA lê a <strong>descrição</strong> do estilo. A imagem fica aqui como referência visual pra você.</p></div>';
        var n=document.getElementById('p-nome'); if(n) n.addEventListener('input',function(){ est.nome=n.value; });
        var r=document.getElementById('p-ref'); if(r) r.addEventListener('input',function(){ est.referencia=r.value; });
        lado.querySelectorAll('[data-fundo]').forEach(function(f){ f.addEventListener('click',function(){ est.fundo=f.getAttribute('data-fundo'); pintarArt(); pintarLado(); }); });
        var fi=document.getElementById('p-file'), rb=document.getElementById('p-refimg');
        if(rb&&fi){ rb.addEventListener('click',function(){ fi.click(); });
          fi.addEventListener('change',function(){ var f=fi.files[0]; if(!f)return; var rd=new FileReader(); rd.onload=function(){ est.refImg=rd.result; pintarLado(); }; rd.readAsDataURL(f); }); }
      }
    }
    document.getElementById('es-palco') ;
    art.addEventListener('pointerdown',function(e){ if(e.target===art){ est.sel=null; pintarArt(); pintarLado(); } });
    viewEl.querySelectorAll('[data-add]').forEach(function(b){ b.addEventListener('click',function(){
      var t=b.getAttribute('data-add'), novo;
      if(t==='texto') novo={id:uid(),tipo:'texto',x:80,y:300,w:900,h:160,texto:'Novo texto',tamanho:64,cor:'#ffffff',peso:800};
      else if(t==='tag') novo={id:uid(),tipo:'tag',x:80,y:80,w:280,h:70,texto:'Selo',tamanho:30,cor:'#ffffff',corFundo:'rgba(255,255,255,0.16)'};
      else if(t==='circulo') novo={id:uid(),tipo:'circulo',x:400,y:400,w:220,h:220,corFundo:'#d66c22'};
      else novo={id:uid(),tipo:'retangulo',x:300,y:400,w:400,h:220,corFundo:'#d66c22',radius:24};
      est.elementos.push(novo); est.sel=novo.id; pintarArt(); pintarLado();
    }); });
    document.getElementById('es-formato').addEventListener('change',function(){ est.formato=this.value; est.sel=null; renderCriativos(); });
    document.getElementById('es-cliente').addEventListener('change',function(){ est.cliente=this.value; });
    document.getElementById('es-limpar').addEventListener('click',function(){ est=estNovo(); renderCriativos(); });
    document.getElementById('es-salvar').addEventListener('click',function(){
      var copia=JSON.parse(JSON.stringify(est)); copia.sel=null;
      store.add('criativos',copia); toast('Criativo salvo'); renderCriativos();
    });
    document.getElementById('es-png').addEventListener('click',exportarPNG);
    viewEl.querySelectorAll('[data-abrir]').forEach(function(b){ b.addEventListener('click',function(){
      var id=b.getAttribute('data-abrir'), a=store.get('criativos');
      for(var i=0;i<a.length;i++) if(a[i].id===id && a[i].elementos){ est=JSON.parse(JSON.stringify(a[i])); est.sel=null; renderCriativos(); return; }
      toast('Esse item é um texto antigo, não um layout.');
    }); });
    document.getElementById('es-gerar').addEventListener('click',gerarComIA);

    function gerarComIA(){
      var desc=document.getElementById('es-desc').value.trim();
      if(!desc){ toast('Descreva o criativo primeiro'); return; }
      var c=cli.filter(function(x){return x.empresa===est.cliente;})[0];
      var ctx = c? ('Cliente: '+c.empresa+'. Nicho/serviços: '+(c.servicos||'—')+'. Instagram: '+(c.instagram||'—')+'.') : 'Cliente: a própria agência Studio Sette.';
      var ref = est.referencia? ('Siga esta identidade visual: '+est.referencia+'.') : '';
      var btn=document.getElementById('es-gerar'); btn.disabled=true; btn.textContent='Gerando…';
      chamarIA('conteudo',{tema:est.cliente||'Studio Sette', pedido:
        'Crie o TEXTO de um criativo para redes sociais. '+ctx+' '+ref+'\nPedido: '+desc+
        '\n\nResponda APENAS com um JSON válido, sem markdown, neste formato exato:\n'+
        '{"selo":"texto curto do selo (máx 3 palavras)","titulo":"título impactante (máx 8 palavras)","apoio":"linha de apoio curta (máx 12 palavras)","fundo":"rust|carvao|ambar|noite|verde|vinho|areia|claro|preto"}'
      }).then(function(t){
        btn.disabled=false; btn.textContent='Gerar criativo';
        var m=/\{[\s\S]*\}/.exec(t); if(!m){ toast('A IA não devolveu um layout válido'); return; }
        var d; try { d=JSON.parse(m[0]); } catch(e){ toast('Resposta da IA inválida'); return; }
        var F2=FORMATOS[est.formato];
        est.fundo = fundoById(d.fundo||'rust').id;
        est.nome = (d.titulo||est.nome).slice(0,40);
        est.elementos=[
          {id:uid(),tipo:'tag',x:70,y:70,w:Math.min(520,(d.selo||'').length*26+90),h:74,texto:(d.selo||'Studio Sette'),tamanho:32,cor:'#ffffff',corFundo:'rgba(255,255,255,0.18)'},
          {id:uid(),tipo:'texto',x:70,y:Math.round(F2.h*0.45),w:F2.w-140,h:Math.round(F2.h*0.28),texto:(d.titulo||'Título'),tamanho:Math.round(F2.w*0.075),cor:'#ffffff',peso:800},
          {id:uid(),tipo:'texto',x:70,y:Math.round(F2.h*0.76),w:F2.w-140,h:Math.round(F2.h*0.10),texto:(d.apoio||''),tamanho:Math.round(F2.w*0.035),cor:'rgba(255,255,255,0.82)',peso:500}
        ];
        est.sel=null; renderCriativos(); toast('Criativo gerado ✓');
      }).catch(function(err){ btn.disabled=false; btn.textContent='Gerar criativo'; toast(String(err).slice(0,70)); });
    }

    function exportarPNG(){
      var F2=FORMATOS[est.formato];
      var cv=document.createElement('canvas'); cv.width=F2.w; cv.height=F2.h;
      var ctx=cv.getContext('2d');
      var fu=fundoById(est.fundo);
      if(fu.cores[0]===fu.cores[1]){ ctx.fillStyle=fu.cores[0]; }
      else { var g=ctx.createLinearGradient(0,0,F2.w,F2.h); g.addColorStop(0,fu.cores[0]); g.addColorStop(1,fu.cores[1]); ctx.fillStyle=g; }
      ctx.fillRect(0,0,F2.w,F2.h);
      est.elementos.forEach(function(el){
        if(el.tipo==='retangulo'||el.tipo==='circulo'||el.tipo==='tag'){
          ctx.fillStyle = /^rgba?\(/.test(el.corFundo)? el.corFundo : (el.corFundo||'#d66c22');
          ctx.beginPath();
          var r = el.tipo==='circulo'? Math.min(el.w,el.h)/2 : (el.tipo==='tag'? el.h/2 : (el.radius||0));
          if(el.tipo==='circulo'){ ctx.ellipse(el.x+el.w/2, el.y+el.h/2, el.w/2, el.h/2, 0, 0, Math.PI*2); }
          else { var x=el.x,y=el.y,w=el.w,h=el.h; r=Math.min(r,w/2,h/2);
            ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); }
          ctx.closePath(); ctx.fill();
        }
        if(el.tipo==='texto'||el.tipo==='tag'){
          ctx.fillStyle=el.cor||'#fff';
          ctx.font=(el.peso||700)+' '+el.tamanho+'px "Inter Tight", Inter, sans-serif';
          ctx.textBaseline='middle';
          var linhas=quebrar(ctx, el.texto||'', el.w);
          var lh=el.tamanho*1.12;
          var alturaTotal=linhas.length*lh;
          var yIni = el.tipo==='tag' ? el.y+el.h/2 : el.y + Math.max(lh/2, (el.h-alturaTotal)/2 + lh/2);
          linhas.forEach(function(ln,i){
            var lx=el.x; if(el.tipo==='tag'){ ctx.textAlign='center'; lx=el.x+el.w/2; } else ctx.textAlign='left';
            ctx.fillText(ln, lx, yIni+i*lh);
          });
        }
      });
      var a=document.createElement('a');
      a.download=(est.nome||'criativo').replace(/[^\w\- ]/g,'').trim().replace(/\s+/g,'-').toLowerCase()+'-'+est.formato+'.png';
      a.href=cv.toDataURL('image/png'); a.click();
      toast('PNG exportado ✓');
    }
    function quebrar(ctx, txt, maxW){
      var out=[]; (txt||'').split('\n').forEach(function(par){
        var pal=par.split(' '), linha='';
        pal.forEach(function(p){
          var t=linha? linha+' '+p : p;
          if(ctx.measureText(t).width>maxW && linha){ out.push(linha); linha=p; } else linha=t;
        });
        out.push(linha);
      });
      return out;
    }
    pintarArt(); pintarLado();
  }

  function renderCriativosAntigo(){
    setHead('Criativos IA', store.get('criativos').length);
    var cli=store.get('clientes').map(function(c){return c.empresa;});
    var salvos=store.get('criativos');
    viewEl.innerHTML =
      '<div class="os-banner"><svg viewBox="0 0 24 24" class="ic">'+IC.bolt+'</svg>Gere legendas, roteiros e ideias com IA e salve na biblioteca pra reusar.</div>'+
      '<div class="dash-grid"><div>'+
        '<div class="panel"><div class="panel-head"><h2>Gerar criativo</h2></div><div class="panel-body">'+
          '<form id="cr-form"><div class="form-grid">'+
            '<div class="field"><label>Cliente / nicho</label><input id="cr-cli" list="cr-clis" placeholder="Ex: Cafeteria Grão Nobre"><datalist id="cr-clis">'+cli.map(function(c){return '<option value="'+esc(c)+'">';}).join('')+'</datalist></div>'+
            '<div class="field"><label>Tipo</label><select id="cr-tipo"><option>Legenda de post</option><option>Roteiro de Reels</option><option>Ideias de conteúdo</option><option>Texto de anúncio</option><option>Story sequência</option></select></div>'+
            '<div class="field col-2"><label>Tema / pedido</label><textarea id="cr-tema" placeholder="Ex: lançamento do café de inverno, tom acolhedor"></textarea></div>'+
          '</div><div class="modal-actions"><button type="submit" class="btn-primary" style="flex:1;justify-content:center"><svg viewBox="0 0 24 24" class="ic" style="width:16px;height:16px">'+IC.criativos+'</svg>Gerar criativo</button></div></form>'+
          '<div id="cr-out"></div>'+
        '</div></div>'+
      '</div><div>'+
        '<div class="rail-card"><h3><svg viewBox="0 0 24 24" class="ic">'+IC.arquivos+'</svg>Biblioteca ('+salvos.length+')</h3>'+
          (salvos.length? salvos.slice(0,12).map(function(c){
            return '<div class="rail-item" style="cursor:pointer" data-ver="'+c.id+'"><div class="ri-main">'+esc(c.titulo||c.tipo)+'<div class="ri-sub">'+esc(c.cliente||'—')+' · '+esc(c.tipo||'')+'</div></div></div>';
          }).join('') : '<div class="rail-empty">Nada salvo ainda.</div>')+'</div>'+
      '</div></div>';

    document.getElementById('cr-form').addEventListener('submit',function(e){
      e.preventDefault();
      var cliente=document.getElementById('cr-cli').value.trim();
      var tipo=document.getElementById('cr-tipo').value;
      var tema=document.getElementById('cr-tema').value.trim();
      var out=document.getElementById('cr-out');
      out.innerHTML='<div class="os-banner" style="margin-top:1rem"><svg viewBox="0 0 24 24" class="ic">'+IC.clock+'</svg>Criando…</div>';
      chamarIA('conteudo',{tema:cliente||tema,pedido:tipo+'. '+tema}).then(function(texto){
        out.innerHTML='<div class="panel" style="margin-top:1rem"><div class="panel-head"><h2>Resultado</h2><button class="link" id="cr-copy">Copiar</button></div><div class="panel-body"><div style="white-space:pre-wrap;font-size:.9rem;line-height:1.55;color:var(--text-soft)">'+esc(texto)+'</div>'+
          '<div class="modal-actions"><button class="btn-primary" id="cr-save" style="flex:1;justify-content:center">Salvar na biblioteca</button></div></div></div>';
        document.getElementById('cr-copy').addEventListener('click',function(){ navigator.clipboard.writeText(texto).then(function(){toast('Copiado');}); });
        document.getElementById('cr-save').addEventListener('click',function(){
          store.add('criativos',{titulo:(tema||tipo).slice(0,60),tipo:tipo,cliente:cliente,conteudo:texto});
          toast('Salvo na biblioteca'); renderSidebar(); renderCriativos();
        });
      }).catch(function(err){ out.innerHTML=avisoErro(esc(String(err))); });
    });
    viewEl.querySelectorAll('[data-ver]').forEach(function(el){
      el.addEventListener('click',function(){
        var id=el.getAttribute('data-ver'), r=null, a=store.get('criativos');
        for(var i=0;i<a.length;i++) if(a[i].id===id) r=a[i]; if(!r) return;
        openModal('<h2>'+esc(r.titulo||r.tipo)+'</h2><p class="muted" style="margin-top:-.7rem;margin-bottom:1rem;font-size:.85rem">'+esc(r.cliente||'—')+' · '+esc(r.tipo||'')+'</p>'+
          '<div class="panel"><div class="panel-body"><div style="white-space:pre-wrap;font-size:.9rem;line-height:1.55;color:var(--text-soft)">'+esc(r.conteudo||'')+'</div></div></div>'+
          '<div class="modal-actions"><button class="btn-primary" id="cv-copy" style="flex:1;justify-content:center">Copiar</button><button class="btn-danger" id="cv-del">Excluir</button></div>');
        document.getElementById('cv-copy').addEventListener('click',function(){ navigator.clipboard.writeText(r.conteudo||'').then(function(){toast('Copiado');}); });
        document.getElementById('cv-del').addEventListener('click',function(){ if(!confirm('Excluir este criativo?'))return; store.remove('criativos',id); closeModal(); toast('Excluído'); renderSidebar(); renderCriativos(); });
      });
    });
  }

  /* ============ AUTOMAÇÕES ============ */
  var GATILHOS=[
    {value:'lead_parado',label:'Lead parado há X dias'},
    {value:'lead_novo',label:'Lead novo sem contato'},
    {value:'projeto_prazo',label:'Projeto com prazo vencendo'}
  ];
  var ACOES=[
    {value:'gerar_followup',label:'Gerar mensagem de follow-up (IA)'},
    {value:'criar_tarefa',label:'Criar tarefa para a equipe'}
  ];
  function renderAutomacoes(){
    setHead('Automações', store.get('automacoes').length);
    addBtn('Nova automação', novaA);
    var lista=store.get('automacoes');
    var aviso='<div class="os-banner"><svg viewBox="0 0 24 24" class="ic">'+IC.bolt+'</svg><strong>Importante:</strong> como a plataforma roda no navegador (sem servidor), as automações não disparam sozinhas em segundo plano. Elas rodam quando você clica em <strong>Executar</strong> — que já varre os dados e faz o trabalho.</div>';
    if(!lista.length){ viewEl.innerHTML=aviso+emptyState(IC.automacoes,'Nenhuma automação','Crie regras do tipo "lead parado → gerar follow-up".','Nova automação'); var b=viewEl.querySelector('.empty-state .btn-primary'); if(b)b.addEventListener('click',novaA); return; }
    viewEl.innerHTML=aviso+'<div class="table-wrap"><div class="table-scroll"><table class="data-table"><thead><tr><th>Automação</th><th class="hide-sm">Gatilho</th><th class="hide-sm">Ação</th><th>Status</th><th></th></tr></thead><tbody>'+
      lista.map(function(a){
        var g=GATILHOS.filter(function(x){return x.value===a.gatilho;})[0];
        var ac=ACOES.filter(function(x){return x.value===a.acao;})[0];
        return '<tr data-id="'+a.id+'"><td><div class="cell-name">'+esc(a.nome)+'</div></td>'+
          '<td class="hide-sm muted">'+esc(g?g.label.replace('X',a.dias||3):'—')+'</td>'+
          '<td class="hide-sm muted">'+esc(ac?ac.label:'—')+'</td>'+
          '<td>'+pill(ST.automacoes,a.status||'ativa')+'</td>'+
          '<td style="white-space:nowrap"><button class="btn-primary" data-run="'+a.id+'" data-stop style="font-size:.8rem;padding:.4rem .8rem">Executar</button></td></tr>';
      }).join('')+'</tbody></table></div></div><div id="au-out"></div>';
    viewEl.querySelectorAll('tbody tr').forEach(function(tr){ tr.addEventListener('click',function(e){ if(e.target.closest('[data-stop]'))return; editarA(tr.getAttribute('data-id')); }); });
    viewEl.querySelectorAll('[data-run]').forEach(function(b){ b.addEventListener('click',function(){ executarA(b.getAttribute('data-run')); }); });

    function aFields(){ return [ {name:'nome',label:'Nome da automação',col2:true},
      {name:'gatilho',label:'Quando (gatilho)',type:'select',options:GATILHOS},
      {name:'dias',label:'Dias (se aplicável)',type:'number'},
      {name:'acao',label:'Então (ação)',type:'select',options:ACOES},
      {name:'status',label:'Status',type:'select',options:ST.automacoes.map(function(s){return {value:s.key,label:s.label};})} ]; }
    function novaA(){ openForm({title:'Nova automação',fields:aFields(),values:{status:'ativa',dias:3},onSave:function(d){ store.add('automacoes',d); toast('Automação criada'); renderSidebar(); renderAutomacoes(); }}); }
    function editarA(id){ var r=null,a=store.get('automacoes'); for(var i=0;i<a.length;i++) if(a[i].id===id) r=a[i]; if(!r)return;
      openForm({title:'Editar automação',fields:aFields(),values:r,onSave:function(d){ store.update('automacoes',id,d); toast('Atualizado'); renderAutomacoes(); },onDelete:function(){ store.remove('automacoes',id); toast('Excluída'); renderSidebar(); renderAutomacoes(); }}); }

    function alvos(regra){
      var dias=Number(regra.dias)||3, limite=diaAtras(dias);
      if(regra.gatilho==='lead_parado') return LEADS.filter(function(l){ return ['novo','contatado','negociando'].indexOf(l.status||'novo')>-1 && (l.created_at||'').slice(0,10)<=limite; });
      if(regra.gatilho==='lead_novo') return LEADS.filter(function(l){ return (l.status||'novo')==='novo'; });
      if(regra.gatilho==='projeto_prazo'){ var lim=diaAtras(-dias); return store.get('projetos').filter(function(p){ return p.status!=='entregue' && p.prazo && p.prazo<=lim; }); }
      return [];
    }
    function executarA(id){
      var r=null,a=store.get('automacoes'); for(var i=0;i<a.length;i++) if(a[i].id===id) r=a[i]; if(!r)return;
      var out=document.getElementById('au-out');
      var lista2=alvos(r);
      if(!lista2.length){ out.innerHTML='<div class="os-banner" style="margin-top:1rem"><svg viewBox="0 0 24 24" class="ic">'+IC.bolt+'</svg>Nenhum registro se encaixa no gatilho de "'+esc(r.nome)+'" agora.</div>'; return; }
      if(r.acao==='criar_tarefa'){
        lista2.forEach(function(x){ store.add('tarefas',{titulo:(r.nome+' — '+(x.empresa||x.nome)),projeto:'',responsavel:'',prioridade:'media',status:'afazer',prazo:hoje()}); });
        toast(lista2.length+' tarefa(s) criada(s)'); renderSidebar();
        out.innerHTML='<div class="os-banner" style="margin-top:1rem;border-color:rgba(53,192,106,.4);color:var(--c-green)"><svg viewBox="0 0 24 24" class="ic" style="color:var(--c-green)">'+IC.bolt+'</svg>Criei '+lista2.length+' tarefa(s) em Tarefas ✓</div>';
        return;
      }
      // gerar_followup
      var alvo=lista2.slice(0,3);
      out.innerHTML='<div class="os-banner" style="margin-top:1rem"><svg viewBox="0 0 24 24" class="ic">'+IC.clock+'</svg>Gerando '+alvo.length+' mensagem(ns) com a IA…</div>';
      Promise.all(alvo.map(function(l){
        return chamarIA('followup',{empresa:l.empresa,dono:l.dono,nicho:l.nicho,interesse:l.interesse,status:l.status,notas:l.notas})
          .then(function(t){ return {lead:l,texto:t}; }).catch(function(e){ return {lead:l,erro:String(e)}; });
      })).then(function(res){
        out.innerHTML='<div class="panel" style="margin-top:1rem"><div class="panel-head"><h2>'+esc(r.nome)+' — '+res.length+' resultado(s)</h2><span class="muted" style="font-size:.8rem">'+lista2.length+' lead(s) no gatilho</span></div><div class="panel-body">'+
          res.map(function(x){
            var wa=x.lead.dono?'https://wa.me/?text='+encodeURIComponent(x.texto||''):'';
            return '<div style="padding:.8rem 0;border-top:1px solid var(--border)"><div class="cell-name">'+esc(x.lead.empresa)+'</div>'+
              (x.erro? '<div class="muted" style="color:var(--c-red);font-size:.85rem">'+esc(x.erro)+'</div>'
                     : '<div style="white-space:pre-wrap;font-size:.88rem;color:var(--text-soft);margin:.4rem 0">'+esc(x.texto)+'</div>'+
                       '<button class="btn-ghost" data-cp="'+esc(encodeURIComponent(x.texto))+'">Copiar</button>')+
            '</div>';
          }).join('')+'</div></div>';
        out.querySelectorAll('[data-cp]').forEach(function(b){ b.addEventListener('click',function(){ navigator.clipboard.writeText(decodeURIComponent(b.getAttribute('data-cp'))).then(function(){toast('Copiado');}); }); });
      });
    }
  }

  /* ============ CENTRAL DE IA ============ */
  var chatHist=[];
  function renderCentralIA(){
    setHead('Central de IA', null);
    var prompts=store.get('prompts');
    viewEl.innerHTML =
      '<div class="dash-grid"><div>'+
        '<div class="panel"><div class="panel-head"><h2>Converse com a IA</h2><button class="link" id="ch-limpar">Limpar</button></div>'+
        '<div class="panel-body"><div id="ch-msgs" style="min-height:220px;max-height:52vh;overflow-y:auto;display:flex;flex-direction:column;gap:.7rem;padding:.3rem 0"></div>'+
        '<form id="ch-form" style="display:flex;gap:.5rem;margin-top:.8rem">'+
          '<input id="ch-in" placeholder="Pergunte qualquer coisa sobre a agência, marketing, clientes…" style="flex:1;padding:.7rem .8rem;background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text);font-family:var(--font);font-size:.92rem">'+
          '<button type="submit" class="btn-primary">Enviar</button>'+
        '</form></div></div>'+
      '</div><div>'+
        '<div class="rail-card"><h3><svg viewBox="0 0 24 24" class="ic">'+IC.prompts+'</svg>Prompts salvos</h3>'+
          (prompts.length? prompts.slice(0,10).map(function(p){ return '<div class="rail-item" style="cursor:pointer" data-usar="'+esc(encodeURIComponent(p.texto||''))+'"><div class="ri-main">'+esc(p.nome)+'<div class="ri-sub">'+esc(p.categoria||'')+'</div></div></div>'; }).join('')
            : '<div class="rail-empty">Nenhum prompt salvo. Crie em <strong>Prompts</strong>.</div>')+
        '</div>'+
      '</div></div>';
    var msgs=document.getElementById('ch-msgs');
    function pintar(){
      msgs.innerHTML=chatHist.map(function(m){
        var eu=m.role==='user';
        return '<div style="align-self:'+(eu?'flex-end':'flex-start')+';max-width:82%;background:'+(eu?'var(--accent-glow-soft)':'var(--panel-2)')+';border:1px solid var(--border);border-radius:12px;padding:.6rem .8rem;font-size:.9rem;line-height:1.5;white-space:pre-wrap;color:'+(eu?'var(--accent-light)':'var(--text-soft)')+'">'+esc(m.content)+'</div>';
      }).join('')||'<div class="rail-empty">Comece a conversa — a IA conhece o contexto do Studio Sette.</div>';
      msgs.scrollTop=msgs.scrollHeight;
    }
    pintar();
    document.getElementById('ch-limpar').addEventListener('click',function(){ chatHist=[]; pintar(); });
    viewEl.querySelectorAll('[data-usar]').forEach(function(el){ el.addEventListener('click',function(){ document.getElementById('ch-in').value=decodeURIComponent(el.getAttribute('data-usar')); document.getElementById('ch-in').focus(); }); });
    document.getElementById('ch-form').addEventListener('submit',function(e){
      e.preventDefault();
      var inp=document.getElementById('ch-in'), txt=inp.value.trim(); if(!txt) return;
      chatHist.push({role:'user',content:txt}); inp.value=''; pintar();
      var c=cfgGet();
      var sys='Você é o assistente do '+(c.agencia||'Studio Sette')+', uma agência de marketing e fotografia em São Caetano do Sul. Responde em português do Brasil, de forma clara, prática e objetiva. Contexto atual: '+LEADS.length+' leads, '+store.get('clientes').length+' clientes, '+store.get('projetos').length+' projetos.';
      chatHist.push({role:'assistant',content:'…'}); pintar();
      chatIA([{role:'system',content:sys}].concat(chatHist.slice(0,-1))).then(function(t){
        chatHist[chatHist.length-1]={role:'assistant',content:t}; pintar();
      }).catch(function(err){ chatHist[chatHist.length-1]={role:'assistant',content:'⚠️ '+String(err)}; pintar(); });
    });
  }

  /* ============ PROMPTS ============ */
  function renderPrompts(){
    crudModule({
      key:'prompts', title:'Prompts', singular:'prompt', icon:IC.prompts,
      emptyMsg:'Salve prompts que você usa sempre e reutilize na Central de IA.',
      fields:[ {name:'nome',label:'Nome',col2:true},
        {name:'categoria',label:'Categoria',type:'select',options:['Conteúdo','Vendas','Atendimento','Fotografia','Orçamento','Outro']},
        {name:'texto',label:'Prompt',type:'textarea',col2:true,placeholder:'Ex: Escreva 5 ideias de post para {cliente} no nicho {nicho}…'} ],
      head:[{label:'Prompt'},{label:'Categoria',hide:true}],
      row:function(p){ return '<td><div class="cell-name">'+esc(p.nome)+'</div><div class="cell-sub">'+esc((p.texto||'').slice(0,70))+'</div></td>'+
        '<td class="hide-sm"><span class="chip accent">'+esc(p.categoria||'—')+'</span></td>'; }
    });
  }

  /* ============ ANALYTICS ============ */
  function barras(itens){
    var max=Math.max.apply(null,itens.map(function(i){return i.valor;}).concat([1]));
    return '<div class="funnel">'+itens.map(function(i){
      return '<div class="funnel-row"><span style="min-width:96px;font-size:.82rem;color:var(--text-soft)">'+esc(i.label)+'</span>'+
        '<div class="funnel-bar"><span style="width:'+Math.round(i.valor/max*100)+'%;background:'+(i.cor||'var(--accent)')+'"></span></div>'+
        '<span class="fn-count" style="min-width:70px">'+esc(i.txt)+'</span></div>';
    }).join('')+'</div>';
  }
  function renderAnalytics(){
    setHead('Analytics', null);
    var clientes=store.get('clientes'), projetos=store.get('projetos'), tarefas=store.get('tarefas'),
        fin=store.get('financeiro'), orc=store.get('orcamentos');
    var totalLeads=LEADS.length;
    var fechados=LEADS.filter(function(l){return l.status==='fechado';}).length;
    var conv= totalLeads? (fechados/totalLeads*100) : 0;
    var recebido=fin.filter(function(f){return f.tipo==='recebido';}).reduce(function(s,f){return s+(Number(f.valor)||0);},0);
    var aReceber=fin.filter(function(f){return f.tipo==='a_receber';}).reduce(function(s,f){return s+(Number(f.valor)||0);},0);
    var entregues=projetos.filter(function(p){return p.status==='entregue';}).length;
    var feitas=tarefas.filter(function(t){return t.status==='feito';}).length;

    // Receita por mês (últimos 6)
    var meses=[], agora=new Date();
    for(var i=5;i>=0;i--){ var d=new Date(agora.getFullYear(),agora.getMonth()-i,1); meses.push(d.toISOString().slice(0,7)); }
    var receitaMes=meses.map(function(m){
      var v=fin.filter(function(f){return f.tipo==='recebido' && (f.data||'').slice(0,7)===m;}).reduce(function(s,f){return s+(Number(f.valor)||0);},0);
      var nome=new Date(m+'-01T00:00:00').toLocaleDateString('pt-BR',{month:'short'});
      return { label:nome, valor:v, txt:moneyFmt(v), cor:'var(--accent)' };
    });

    // Funil
    var funil=ST.leads.map(function(s){ var n=LEADS.filter(function(l){return (l.status||'novo')===s.key;}).length;
      return { label:s.label, valor:n, txt:String(n), cor:s.color }; });

    // Produtividade por responsável
    var porResp={}; tarefas.forEach(function(t){ var r=t.responsavel||'Sem responsável'; porResp[r]=porResp[r]||{tot:0,ok:0}; porResp[r].tot++; if(t.status==='feito') porResp[r].ok++; });
    var prod=Object.keys(porResp).map(function(r){ return { label:r, valor:porResp[r].ok, txt:porResp[r].ok+'/'+porResp[r].tot, cor:'var(--c-green)' }; });

    // Top clientes por receita
    var porCli={}; fin.filter(function(f){return f.tipo==='recebido';}).forEach(function(f){ var c=f.cliente||'—'; porCli[c]=(porCli[c]||0)+(Number(f.valor)||0); });
    var top=Object.keys(porCli).map(function(c){ return {label:c,valor:porCli[c],txt:moneyFmt(porCli[c]),cor:'var(--c-purple)'}; })
      .sort(function(a,b){return b.valor-a.valor;}).slice(0,5);

    function kpi(label,val,sub,cor,icon){ return '<div class="kpi" style="--kpi-c:'+cor+'"><div class="kpi-label"><svg viewBox="0 0 24 24" class="ic">'+icon+'</svg>'+label+'</div><div class="kpi-value">'+val+'</div><div class="kpi-sub">'+sub+'</div></div>'; }

    viewEl.innerHTML =
      '<div class="os-banner"><svg viewBox="0 0 24 24" class="ic">'+IC.bolt+'</svg>Visão executiva do Studio Sette — calculada ao vivo a partir dos seus leads, projetos, tarefas e financeiro.</div>'+
      '<div class="kpi-row">'+
        kpi('Conversão do funil', conv.toFixed(1)+'%', fechados+' de '+totalLeads+' leads fechados','var(--c-green)',IC.leads)+
        kpi('Receita recebida', moneyFmt(recebido), moneyFmt(aReceber)+' a receber','var(--accent)',IC.money)+
        kpi('Projetos entregues', entregues, projetos.length+' no total','var(--c-purple)',IC.projetos)+
        kpi('Tarefas concluídas', feitas, tarefas.length+' no total','var(--c-blue)',IC.tarefas)+
      '</div>'+
      '<div class="dash-grid"><div>'+
        '<div class="panel"><div class="panel-head"><h2>Receita por mês (6 meses)</h2></div><div class="panel-body">'+
          (recebido? barras(receitaMes) : '<div class="rail-empty">Nenhuma receita lançada ainda — registre em Financeiro.</div>')+'</div></div>'+
        '<div class="panel"><div class="panel-head"><h2>Funil comercial</h2><button class="link" data-goto="leads">Abrir CRM →</button></div><div class="panel-body">'+
          (totalLeads? barras(funil) : '<div class="rail-empty">Nenhum lead ainda.</div>')+'</div></div>'+
        '<div class="panel"><div class="panel-head"><h2>Produtividade da equipe</h2><button class="link" data-goto="tarefas">Ver tarefas →</button></div><div class="panel-body">'+
          (prod.length? barras(prod) : '<div class="rail-empty">Nenhuma tarefa cadastrada.</div>')+'</div></div>'+
      '</div><div>'+
        '<div class="rail-card"><h3><svg viewBox="0 0 24 24" class="ic">'+IC.money+'</svg>Top clientes por receita</h3>'+
          (top.length? barras(top) : '<div class="rail-empty">Sem receita por cliente ainda.</div>')+'</div>'+
        '<div class="rail-card"><h3><svg viewBox="0 0 24 24" class="ic">'+IC.orcamento+'</svg>Orçamentos</h3>'+
          (orc.length? barras(ST.orcamentos.map(function(s){var n=orc.filter(function(o){return (o.status||'rascunho')===s.key;}).length;return {label:s.label,valor:n,txt:String(n),cor:s.color};})) : '<div class="rail-empty">Nenhum orçamento ainda.</div>')+'</div>'+
        '<div class="rail-card"><h3><svg viewBox="0 0 24 24" class="ic">'+IC.clientes+'</svg>Carteira</h3>'+
          '<div class="rail-item"><div class="ri-main">Clientes ativos<div class="ri-sub">'+clientes.filter(function(c){return c.status==='ativo';}).length+' de '+clientes.length+'</div></div></div>'+
          '<div class="rail-item"><div class="ri-main">Receita recorrente<div class="ri-sub">'+moneyFmt(clientes.filter(function(c){return c.status==='ativo';}).reduce(function(s,c){return s+(Number(c.valor_mensal)||0);},0))+' / mês</div></div></div>'+
        '</div>'+
      '</div></div>';
    viewEl.querySelectorAll('[data-goto]').forEach(function(b){ b.addEventListener('click',function(){ go(b.getAttribute('data-goto')); }); });
  }

  /* ============ CONFIGURAÇÕES ============ */
  function renderConfig(){
    setHead('Configurações', null);
    var c=cfgGet();
    viewEl.innerHTML =
      '<div class="panel" style="max-width:660px"><div class="panel-head"><h2>Dados da agência</h2></div><div class="panel-body">'+
        '<form id="cfg-form"><div class="form-grid">'+
          '<div class="field col-2"><label>Nome da agência</label><input name="agencia" value="'+esc(c.agencia||'Studio Sette')+'"></div>'+
          '<div class="field"><label>WhatsApp (com DDD)</label><input name="whatsapp" value="'+esc(c.whatsapp||'11954324201')+'" placeholder="11999999999"></div>'+
          '<div class="field"><label>Instagram</label><input name="instagram" value="'+esc(c.instagram||'@_studiosette')+'"></div>'+
          '<div class="field col-2"><label>Endereço</label><input name="endereco" value="'+esc(c.endereco||'')+'"></div>'+
        '</div>'+
        '<div class="panel-head" style="padding-left:0;padding-right:0;margin-top:1rem"><h2>Inteligência Artificial</h2></div>'+
        '<div class="form-grid">'+
          '<div class="field col-2"><label>Chave do Groq (grátis — console.groq.com/keys)</label><input name="groq_key" type="password" value="'+esc(c.groq_key||'')+'" placeholder="gsk_..."></div>'+
        '</div>'+
        '<p class="muted" style="font-size:.8rem;margin-top:.4rem">Cole aqui e não precisa mais mexer em arquivo. Fica salvo neste navegador.</p>'+
        '<div class="modal-actions"><button type="submit" class="btn-primary" style="flex:1;justify-content:center">Salvar</button>'+
        '<button type="button" class="btn-ghost" id="cfg-test">Testar IA</button></div>'+
        '<div id="cfg-out"></div>'+
      '</form></div></div>';
    var form=document.getElementById('cfg-form');
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var novo={};
      ['agencia','whatsapp','instagram','endereco','groq_key'].forEach(function(k){ novo[k]=form.elements[k].value.trim(); });
      cfgSet(novo); toast('Configurações salvas ✓');
    });
    document.getElementById('cfg-test').addEventListener('click',function(){
      var out=document.getElementById('cfg-out');
      var k=form.elements['groq_key'].value.trim();
      if(k){ var atual=cfgGet(); atual.groq_key=k; cfgSet(atual); }
      out.innerHTML='<div class="os-banner" style="margin-top:1rem"><svg viewBox="0 0 24 24" class="ic">'+IC.clock+'</svg>Testando a chave…</div>';
      chamarIA('atendimento',{pedido:'Responda apenas: conexão OK'})
        .then(function(t){ out.innerHTML='<div class="os-banner" style="margin-top:1rem;border-color:rgba(53,192,106,.4);color:var(--c-green)"><svg viewBox="0 0 24 24" class="ic" style="color:var(--c-green)">'+IC.bolt+'</svg>IA funcionando ✓ — '+esc(t.slice(0,80))+'</div>'; })
        .catch(function(e){ out.innerHTML=avisoErro(esc(String(e))); });
    });
  }

  /* ============ AGENTES IA ============ */
  var AGENTES=[
    { key:'followup', nome:'Agente de Follow-up', desc:'Acompanha leads parados no funil e sugere/manda mensagens de retomada no WhatsApp.', cor:'var(--c-green)' },
    { key:'conteudo', nome:'Agente de Conteúdo', desc:'Gera legendas, ideias de post e roteiros a partir do nicho do cliente.', cor:'var(--c-purple)' },
    { key:'orcamento', nome:'Agente de Orçamentos', desc:'Monta propostas e orçamentos a partir dos serviços e do briefing.', cor:'var(--c-amber)' },
    { key:'atendimento', nome:'Agente de Atendimento', desc:'Responde dúvidas frequentes de clientes e qualifica novos leads 24/7.', cor:'var(--c-blue)' }
  ];
  function renderAgentes(){
    setHead('Agentes IA', null);
    var cfg=store.get('agentes_cfg'); var cfgMap={}; cfg.forEach(function(c){cfgMap[c.key]=c;});
    viewEl.innerHTML=
      '<div class="os-banner"><svg viewBox="0 0 24 24" class="ic">'+IC.bolt+'</svg>Os agentes rodam com <strong>Groq (grátis, sem cartão)</strong>. Para funcionarem, cole sua chave grátis no arquivo <strong>config-ia.js</strong> (pegue em console.groq.com/keys). Sem chave, o botão avisa.</div>'+
      '<div class="kpi-row" style="grid-template-columns:repeat(2,1fr)">'+
      AGENTES.map(function(a){ var on=cfgMap[a.key]&&cfgMap[a.key].enabled;
        return '<div class="panel" style="--kpi-c:'+a.cor+'"><div class="panel-head"><h2><svg viewBox="0 0 24 24" class="ic" style="display:inline-block;width:18px;height:18px;vertical-align:-3px;color:'+a.cor+'">'+IC.agentes+'</svg> '+esc(a.nome)+'</h2><span class="pill"><span class="dot" style="background:'+(on?'var(--c-green)':'var(--text-muted)')+'"></span>'+(on?'Ativo':'Inativo')+'</span></div>'+
          '<div class="panel-body"><p class="muted" style="font-size:.86rem;margin-bottom:.9rem">'+esc(a.desc)+'</p>'+
          '<div style="display:flex;gap:.5rem"><button class="btn-ghost" data-cfg="'+a.key+'">Configurar</button><button class="btn-primary" data-run="'+a.key+'" style="font-size:.85rem">Testar agente</button></div></div></div>';
      }).join('')+'</div>';
    viewEl.querySelectorAll('[data-cfg]').forEach(function(b){ b.addEventListener('click',function(){ cfgAgente(b.getAttribute('data-cfg')); }); });
    viewEl.querySelectorAll('[data-run]').forEach(function(b){ b.addEventListener('click',function(){ runAgente(b.getAttribute('data-run')); }); });

    function agByKey(k){ for(var i=0;i<AGENTES.length;i++) if(AGENTES[i].key===k) return AGENTES[i]; }
    function cfgAgente(k){ var a=agByKey(k); var cur=cfgMap[k]||{key:k,enabled:false,prompt:''};
      openForm({ title:'Configurar '+a.nome,
        fields:[ {name:'enabled',label:'Ativar agente',type:'select',options:[{value:'',label:'Inativo'},{value:'1',label:'Ativo'}],col2:true},
          {name:'prompt',label:'Instruções do agente',type:'textarea',col2:true,placeholder:'Ex: tom de voz, o que priorizar, o que nunca fazer…'} ],
        values:{enabled:cur.enabled?'1':'', prompt:cur.prompt||''},
        onSave:function(d){ var arr=store.get('agentes_cfg').filter(function(x){return x.key!==k;}); arr.push({key:k,enabled:!!d.enabled,prompt:d.prompt}); store.set('agentes_cfg',arr); toast('Configuração salva'); renderAgentes(); } });
    }
    function campoInput(k){
      if(k==='followup'){
        var opts=LEADS.map(function(l){return '<option value="'+l.id+'">'+esc(l.empresa)+' — '+esc(l.dono||'')+'</option>';}).join('');
        return '<div class="field col-2"><label>Lead para reengajar</label><select id="ag-lead">'+(opts||'<option value="">Nenhum lead cadastrado</option>')+'</select></div>';
      }
      if(k==='conteudo'){
        return '<div class="field col-2"><label>Nicho ou empresa</label><input id="ag-tema" placeholder="Ex: cafeteria, estética, advocacia…"></div>'+
               '<div class="field col-2"><label>O que gerar?</label><textarea id="ag-pedido" placeholder="Ex: 3 ideias de post para a semana com legenda pronta"></textarea></div>';
      }
      if(k==='orcamento'){
        return '<div class="field col-2"><label>Empresa / cliente</label><input id="ag-empresa"></div>'+
               '<div class="field col-2"><label>Serviços de interesse</label><input id="ag-interesse" placeholder="Ex: Site + Social + Fotografia"></div>'+
               '<div class="field col-2"><label>Briefing</label><textarea id="ag-pedido" placeholder="Contexto, prazos, o que o cliente precisa…"></textarea></div>';
      }
      return '<div class="field col-2"><label>Pergunta do cliente</label><textarea id="ag-pedido" placeholder="Digite a dúvida do cliente…"></textarea></div>';
    }
    function coletar(k){
      var g=function(id){var e=document.getElementById(id);return e?e.value.trim():'';};
      if(k==='followup'){
        var id=g('ag-lead'),l=null;
        for(var i=0;i<LEADS.length;i++) if(LEADS[i].id===id) l=LEADS[i];
        return l?{empresa:l.empresa,dono:l.dono,nicho:l.nicho,interesse:l.interesse,status:l.status,notas:l.notas}:{};
      }
      return {tema:g('ag-tema'),empresa:g('ag-empresa'),interesse:g('ag-interesse'),pedido:g('ag-pedido')};
    }
    function erroBox(msg){ return '<div class="os-banner" style="border-color:rgba(229,72,77,0.4);color:var(--c-red);margin-top:1rem"><svg viewBox="0 0 24 24" class="ic" style="color:var(--c-red)">'+IC.bolt+'</svg>'+msg+'</div>'; }
    function runAgente(k){ var a=agByKey(k);
      openModal('<h2><svg viewBox="0 0 24 24" class="ic" style="display:inline-block;width:20px;height:20px;vertical-align:-3px;color:'+a.cor+'">'+IC.agentes+'</svg> '+esc(a.nome)+'</h2>'+
        '<form id="ag-form"><div class="form-grid">'+campoInput(k)+'</div>'+
        '<div class="modal-actions"><button type="submit" class="btn-primary" style="flex:1;justify-content:center"><svg viewBox="0 0 24 24" class="ic" style="width:16px;height:16px">'+IC.bolt+'</svg>Gerar</button></div></form>'+
        '<div id="ag-out"></div>');
      document.getElementById('ag-form').addEventListener('submit',function(e){
        e.preventDefault();
        var out=document.getElementById('ag-out');
        out.innerHTML='<div class="os-banner" style="margin-top:1rem"><svg viewBox="0 0 24 24" class="ic">'+IC.clock+'</svg>Gerando com a IA…</div>';
        chamarIA(k, coletar(k)).then(function(texto){
          out.innerHTML='<div class="panel" style="margin-top:1rem"><div class="panel-head"><h2>Resultado</h2><button class="link" id="ag-copy">Copiar</button></div><div class="panel-body"><div style="white-space:pre-wrap;font-size:.9rem;line-height:1.55;color:var(--text-soft)">'+esc(texto)+'</div></div></div>';
          document.getElementById('ag-copy').addEventListener('click',function(){ navigator.clipboard.writeText(texto).then(function(){toast('Copiado');}); });
        }).catch(function(err){ out.innerHTML=erroBox(esc(String(err))); });
      });
    }
  }

  /* ============ AUTH ============ */
  loginForm.addEventListener('submit',function(e){ e.preventDefault(); loginError.hidden=true; loginBtn.disabled=true; loginBtn.textContent='Entrando…';
    var email=document.getElementById('login-email').value.trim(), pass=document.getElementById('login-pass').value;
    sb.auth.signInWithPassword({email:email,password:pass}).then(function(res){ loginBtn.disabled=false; loginBtn.textContent='Entrar';
      if(res.error){ loginError.textContent='E-mail ou senha inválidos.'; loginError.hidden=false; return; } iniciar(); }); });

  /* ---------- recuperação de senha ----------
     Fluxo: pede link → Supabase manda e-mail → o link volta pra essa mesma
     página com uma sessão de recuperação no hash → tela de senha nova.
     A URL precisa estar liberada em Authentication → URL Configuration. */
  var recoverForm=document.getElementById('recover-form'), recoverBtn=document.getElementById('recover-btn'),
      recoverError=document.getElementById('recover-error'), recoverOk=document.getElementById('recover-ok'),
      newpassForm=document.getElementById('newpass-form'), newpassBtn=document.getElementById('newpass-btn'),
      newpassError=document.getElementById('newpass-error');

  /* O supabase-js consome o hash na inicialização, então lemos antes de qualquer await. */
  var emRecuperacao = /type=recovery/.test(location.hash) || /type=recovery/.test(location.search);

  function mostrarCard(qual){ // 'login' | 'recover' | 'newpass'
    loginForm.hidden   = qual!=='login';
    recoverForm.hidden = qual!=='recover';
    newpassForm.hidden = qual!=='newpass';
  }

  document.getElementById('go-recover').addEventListener('click',function(){
    document.getElementById('recover-email').value = document.getElementById('login-email').value.trim();
    recoverError.hidden=true; recoverOk.hidden=true; mostrarCard('recover');
    document.getElementById('recover-email').focus();
  });
  document.getElementById('back-login').addEventListener('click',function(){ mostrarCard('login'); });

  recoverForm.addEventListener('submit',function(e){ e.preventDefault();
    recoverError.hidden=true; recoverOk.hidden=true;
    var email=document.getElementById('recover-email').value.trim();
    if(!email){ recoverError.textContent='Informe o e-mail.'; recoverError.hidden=false; return; }
    recoverBtn.disabled=true; recoverBtn.textContent='Enviando…';
    sb.auth.resetPasswordForEmail(email,{ redirectTo: location.origin + location.pathname })
      .then(function(res){
        recoverBtn.disabled=false; recoverBtn.textContent='Enviar link';
        if(res.error){ recoverError.textContent='Não deu pra enviar agora: '+res.error.message; recoverError.hidden=false; return; }
        /* Resposta genérica de propósito: não confirma se o e-mail existe. */
        recoverOk.textContent='Se esse e-mail tiver conta, o link chega em instantes. Confira também o spam.';
        recoverOk.hidden=false;
      });
  });

  newpassForm.addEventListener('submit',function(e){ e.preventDefault(); newpassError.hidden=true;
    var p1=document.getElementById('newpass-1').value, p2=document.getElementById('newpass-2').value;
    if(p1.length<8){ newpassError.textContent='A senha precisa ter no mínimo 8 caracteres.'; newpassError.hidden=false; return; }
    if(p1!==p2){ newpassError.textContent='As senhas não batem.'; newpassError.hidden=false; return; }
    newpassBtn.disabled=true; newpassBtn.textContent='Salvando…';
    sb.auth.updateUser({password:p1}).then(function(res){
      newpassBtn.disabled=false; newpassBtn.textContent='Salvar e entrar';
      if(res.error){ newpassError.textContent='Não deu pra salvar: '+res.error.message+' (o link pode ter expirado — peça outro).'; newpassError.hidden=false; return; }
      history.replaceState(null,'',location.pathname); // limpa o token da URL
      emRecuperacao=false; toast('Senha atualizada'); iniciar();
    });
  });

  /* Link de recuperação clicado: o supabase-js cria a sessão e avisa aqui. */
  sb.auth.onAuthStateChange(function(evento){
    if(evento==='PASSWORD_RECOVERY'){ emRecuperacao=true; mostrarTela('login'); mostrarCard('newpass'); }
  });

  document.getElementById('crm-logout').addEventListener('click',function(){ sb.auth.signOut().then(function(){ location.reload(); }); });
  document.getElementById('tb-menu').addEventListener('click',function(){ shell.classList.toggle('sb-open'); if(scrim) scrim.hidden=!shell.classList.contains('sb-open'); });
  function fecharSidebar(){ shell.classList.remove('sb-open'); if(scrim) scrim.hidden=true; }
  if (scrim) scrim.addEventListener('click',fecharSidebar);

  /* Mostra só uma tela por vez. O style inline garante o resultado mesmo
     se o CSS estiver em cache (regra .os-shell{display:grid} venceria o [hidden]). */
  function mostrarTela(qual){
    var logado = qual==='app';
    loginScreen.hidden = logado;
    loginScreen.style.display = logado ? 'none' : 'flex';
    shell.hidden = !logado;
    shell.style.display = logado ? 'grid' : 'none';
  }
  function iniciar(){ mostrarTela('app'); seed(); renderSidebar(); carregarLeads(function(){ renderSidebar(); render(); }); render(); }
  mostrarTela('login'); // estado inicial: só o login, nunca a plataforma por baixo
  mostrarCard(emRecuperacao ? 'newpass' : 'login');
  sb.auth.getSession().then(function(res){
    /* Na recuperação existe sessão, mas ela serve só pra trocar a senha —
       entrar direto na plataforma pularia a troca. */
    if(emRecuperacao){ mostrarTela('login'); mostrarCard('newpass'); return; }
    if(res.data&&res.data.session) iniciar(); else mostrarTela('login');
  });
})();
