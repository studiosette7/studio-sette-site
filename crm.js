/* ============================================================
   CRM Studio Sette — login (Supabase Auth) + Lista/Kanban estilo Frappe
   ============================================================ */
(function () {
  'use strict';

  var STATUSES = [
    { key: 'novo',       label: 'Novo',       color: 'var(--st-novo)' },
    { key: 'contatado',  label: 'Contatado',  color: 'var(--st-contatado)' },
    { key: 'negociando', label: 'Negociando', color: 'var(--st-negociando)' },
    { key: 'fechado',    label: 'Fechado',    color: 'var(--st-fechado)' },
    { key: 'perdido',    label: 'Perdido',    color: 'var(--st-perdido)' }
  ];
  var PHONE = '5511954324201';

  // ---- Supabase client ----
  if (!window.SUPABASE_URL || window.SUPABASE_URL.indexOf('__') === 0) {
    alert('Supabase ainda não configurado (supabase-config.js).');
    return;
  }
  var sb = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);

  // ---- Elementos ----
  var loginScreen = document.getElementById('login-screen');
  var loginForm   = document.getElementById('login-form');
  var loginError  = document.getElementById('login-error');
  var loginBtn    = document.getElementById('login-btn');
  var app         = document.getElementById('crm-app');
  var shell       = document.getElementById('crm-app');
  var sbNav       = document.getElementById('sb-nav');
  var viewEl      = document.getElementById('crm-view');
  var headingEl   = document.getElementById('tb-heading');
  var countEl     = document.getElementById('tb-count');
  var searchEl    = document.getElementById('crm-search');
  var sortEl      = document.getElementById('crm-sort');
  var detailModal = document.getElementById('detail-modal');
  var detailBody  = document.getElementById('detail-body');
  var scrim       = document.getElementById('sb-scrim');

  var LEADS = [];      // cache local
  var draggingId = null;
  var state = { view: 'list', status: 'all', sort: 'recent', search: '' };

  // ---- Helpers ----
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function statusInfo(key) {
    for (var i = 0; i < STATUSES.length; i++) if (STATUSES[i].key === key) return STATUSES[i];
    return STATUSES[0];
  }
  function iniciais(nome) {
    var p = String(nome || '?').trim().split(/\s+/);
    var a = p[0] ? p[0].charAt(0) : '?';
    var b = p.length > 1 ? p[p.length - 1].charAt(0) : '';
    return (a + b).toUpperCase();
  }
  function fmtData(iso) {
    try {
      var d = new Date(iso);
      return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ' · ' +
             d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return ''; }
  }
  function fmtDataLonga(iso) {
    try {
      return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    } catch (e) { return ''; }
  }
  function waLink(lead) {
    var txt = 'Olá ' + (lead.dono || '') + '! Aqui é do Studio Sette, sobre o contato da ' + (lead.empresa || '') + '.';
    return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(txt);
  }
  function statusPill(key) {
    var s = statusInfo(key);
    return '<span class="status-pill"><span class="sb-dot" style="background:' + s.color + '"></span>' + s.label + '</span>';
  }
  var toastTimer;
  function toast(msg) {
    var t = document.querySelector('.crm-toast');
    if (!t) { t = document.createElement('div'); t.className = 'crm-toast'; document.body.appendChild(t); }
    t.textContent = msg;
    requestAnimationFrame(function () { t.classList.add('show'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  // ============ AUTH ============
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    loginError.hidden = true;
    loginBtn.disabled = true;
    loginBtn.textContent = 'Entrando…';
    var email = document.getElementById('login-email').value.trim();
    var pass  = document.getElementById('login-pass').value;
    sb.auth.signInWithPassword({ email: email, password: pass }).then(function (res) {
      loginBtn.disabled = false;
      loginBtn.textContent = 'Entrar';
      if (res.error) {
        loginError.textContent = 'E-mail ou senha inválidos.';
        loginError.hidden = false;
        return;
      }
      mostrarApp();
    });
  });

  document.getElementById('crm-logout').addEventListener('click', function () {
    sb.auth.signOut().then(function () { location.reload(); });
  });
  document.getElementById('crm-refresh').addEventListener('click', carregarLeads);

  function mostrarApp() {
    loginScreen.hidden = true;
    app.hidden = false;
    carregarLeads();
  }

  // Sessão já ativa?
  sb.auth.getSession().then(function (res) {
    if (res.data && res.data.session) mostrarApp();
  });

  // ============ DADOS ============
  function carregarLeads() {
    viewEl.innerHTML = '<div class="crm-empty">Carregando…</div>';
    sb.from('leads').select('*').order('created_at', { ascending: false }).then(function (res) {
      if (res.error) {
        viewEl.innerHTML = '<div class="crm-empty"><strong>Erro ao carregar</strong>' + esc(res.error.message) + '</div>';
        return;
      }
      LEADS = res.data || [];
      render();
    });
  }

  function atualizarLead(id, campos) {
    return sb.from('leads').update(campos).eq('id', id).then(function (res) {
      if (res.error) { toast('Erro ao salvar'); return false; }
      for (var i = 0; i < LEADS.length; i++) if (LEADS[i].id === id) {
        for (var k in campos) LEADS[i][k] = campos[k];
      }
      return true;
    });
  }

  function excluirLead(id) {
    return sb.from('leads').delete().eq('id', id).then(function (res) {
      if (res.error) { toast('Erro ao excluir'); return false; }
      LEADS = LEADS.filter(function (l) { return l.id !== id; });
      return true;
    });
  }

  // ============ FILTRO + ORDENAÇÃO ============
  function contarStatus(key) {
    return LEADS.filter(function (l) { return (l.status || 'novo') === key; }).length;
  }

  function baseFiltrada() {
    var out = LEADS;
    if (state.search) {
      var f = state.search.toLowerCase();
      out = out.filter(function (l) {
        return (l.empresa || '').toLowerCase().indexOf(f) > -1 ||
               (l.dono || '').toLowerCase().indexOf(f) > -1 ||
               (l.nicho || '').toLowerCase().indexOf(f) > -1 ||
               (l.interesse || '').toLowerCase().indexOf(f) > -1;
      });
    }
    return out;
  }

  function ordenar(list) {
    var arr = list.slice();
    if (state.sort === 'empresa') {
      arr.sort(function (a, b) { return (a.empresa || '').localeCompare(b.empresa || '', 'pt-BR'); });
    } else if (state.sort === 'old') {
      arr.sort(function (a, b) { return new Date(a.created_at) - new Date(b.created_at); });
    } else {
      arr.sort(function (a, b) { return new Date(b.created_at) - new Date(a.created_at); });
    }
    return arr;
  }

  // ============ RENDER ============
  function render() {
    renderSidebar();
    renderTopbar();
    if (state.view === 'kanban') renderKanban();
    else renderLista();
  }

  function renderSidebar() {
    var html = '<button class="sb-item' + (state.status === 'all' ? ' active' : '') + '" data-status="all">' +
      '<svg viewBox="0 0 24 24" class="sb-ic"><path d="M4 6h16M4 12h16M4 18h10"/></svg>' +
      '<span>Todos os leads</span>' +
      '<span class="sb-item-count">' + LEADS.length + '</span></button>';

    html += '<div class="sb-section-label">Etapas do funil</div>';
    html += STATUSES.map(function (s) {
      return '<button class="sb-item' + (state.status === s.key ? ' active' : '') + '" data-status="' + s.key + '">' +
        '<span class="sb-dot" style="background:' + s.color + '"></span>' +
        '<span>' + s.label + '</span>' +
        '<span class="sb-item-count">' + contarStatus(s.key) + '</span></button>';
    }).join('');

    sbNav.innerHTML = html;
    sbNav.querySelectorAll('.sb-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.status = btn.getAttribute('data-status');
        if (state.status !== 'all') setView('list', true); // ver a etapa em lista
        else render();
        fecharSidebarMobile();
      });
    });
  }

  function renderTopbar() {
    var lista = baseFiltrada();
    if (state.view === 'list' && state.status !== 'all') {
      lista = lista.filter(function (l) { return (l.status || 'novo') === state.status; });
    }
    headingEl.textContent = state.status === 'all' ? 'Todos os leads' : statusInfo(state.status).label;
    countEl.textContent = lista.length;

    document.getElementById('vt-list').classList.toggle('active', state.view === 'list');
    document.getElementById('vt-kanban').classList.toggle('active', state.view === 'kanban');
  }

  // ---- LISTA ----
  function renderLista() {
    var lista = baseFiltrada();
    if (state.status !== 'all') lista = lista.filter(function (l) { return (l.status || 'novo') === state.status; });
    lista = ordenar(lista);

    if (!lista.length) {
      viewEl.innerHTML = '<div class="crm-empty"><strong>Nenhum lead por aqui</strong>' +
        (state.search ? 'Nada encontrado para "' + esc(state.search) + '".' : 'Quando um lead preencher o formulário do site, ele aparece aqui.') +
        '</div>';
      return;
    }

    var linhas = lista.map(function (l) {
      var wa = '<a class="lt-wa" href="' + waLink(l) + '" target="_blank" rel="noopener" data-stop>WhatsApp</a>';
      return '<tr data-id="' + l.id + '">' +
        '<td><div class="lt-company">' +
          '<span class="lt-avatar">' + esc(iniciais(l.empresa)) + '</span>' +
          '<div><div class="lt-company-name">' + esc(l.empresa) + '</div>' +
          '<div class="lt-company-sub">' + esc(l.dono) + '</div></div>' +
        '</div></td>' +
        '<td class="lt-hide-sm"><span class="chip">' + esc(l.nicho || '—') + '</span></td>' +
        '<td class="lt-hide-sm"><span class="chip interesse">' + esc(l.interesse || '—') + '</span></td>' +
        '<td>' + statusPill(l.status || 'novo') + '</td>' +
        '<td class="lt-muted lt-hide-sm">' + fmtData(l.created_at) + '</td>' +
        '<td>' + wa + '</td>' +
        '</tr>';
    }).join('');

    viewEl.innerHTML =
      '<div class="list-wrap"><table class="list-table"><thead><tr>' +
        '<th>Empresa</th><th class="lt-hide-sm">Nicho</th><th class="lt-hide-sm">Interesse</th>' +
        '<th>Status</th><th class="lt-hide-sm">Entrou em</th><th></th>' +
      '</tr></thead><tbody>' + linhas + '</tbody></table></div>';

    viewEl.querySelectorAll('tbody tr').forEach(function (tr) {
      tr.addEventListener('click', function (e) {
        if (e.target.closest('[data-stop]')) return;
        abrirDetalhe(tr.getAttribute('data-id'));
      });
    });
  }

  // ---- KANBAN ----
  function renderKanban() {
    var lista = baseFiltrada();
    viewEl.innerHTML = '<div class="kanban" id="kanban">' + STATUSES.map(function (s) {
      var doStatus = lista.filter(function (l) { return (l.status || 'novo') === s.key; });
      var cards = doStatus.map(cardHTML).join('') || '<div class="col-empty">Sem leads aqui</div>';
      return '<section class="kanban-col" data-status="' + s.key + '">' +
        '<div class="col-head"><span class="col-dot" style="background:' + s.color + '"></span>' + s.label +
        '<span class="col-count">' + doStatus.length + '</span></div>' +
        '<div class="col-body">' + cards + '</div></section>';
    }).join('') + '</div>';

    ligarEventosKanban();
  }

  function cardHTML(l) {
    var tags = '<span class="chip interesse">' + esc(l.interesse || '—') + '</span>' +
               '<span class="chip">' + esc(l.nicho || '—') + '</span>';
    return '<article class="lead-card" draggable="true" data-id="' + l.id + '">' +
      '<h3>' + esc(l.empresa) + '</h3>' +
      '<div class="lc-dono">' + esc(l.dono) + '</div>' +
      '<div class="lc-tags">' + tags + '</div>' +
      '<div class="lc-foot"><span class="lc-date">' + fmtData(l.created_at) + '</span>' +
      '<a class="lc-wa" href="' + waLink(l) + '" target="_blank" rel="noopener" data-stop>WhatsApp</a></div>' +
      '</article>';
  }

  function ligarEventosKanban() {
    var kanban = document.getElementById('kanban');
    if (!kanban) return;
    kanban.querySelectorAll('.lead-card').forEach(function (card) {
      card.addEventListener('dragstart', function (e) {
        draggingId = card.getAttribute('data-id');
        card.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
      });
      card.addEventListener('dragend', function () {
        card.classList.remove('dragging');
        draggingId = null;
      });
      card.addEventListener('click', function (e) {
        if (e.target.closest('[data-stop]')) return;
        abrirDetalhe(card.getAttribute('data-id'));
      });
    });

    kanban.querySelectorAll('.kanban-col').forEach(function (col) {
      col.addEventListener('dragover', function (e) { e.preventDefault(); col.classList.add('drag-over'); });
      col.addEventListener('dragleave', function () { col.classList.remove('drag-over'); });
      col.addEventListener('drop', function (e) {
        e.preventDefault();
        col.classList.remove('drag-over');
        var novoStatus = col.getAttribute('data-status');
        if (!draggingId) return;
        var id = draggingId;
        atualizarLead(id, { status: novoStatus }).then(function (ok) {
          if (ok) { render(); toast('Movido para ' + statusInfo(novoStatus).label); }
        });
      });
    });
  }

  // ============ DETALHE (DRAWER) ============
  function abrirDetalhe(id) {
    var l = null;
    for (var i = 0; i < LEADS.length; i++) if (LEADS[i].id === id) l = LEADS[i];
    if (!l) return;

    var opts = STATUSES.map(function (s) {
      return '<option value="' + s.key + '"' + ((l.status || 'novo') === s.key ? ' selected' : '') + '>' + s.label + '</option>';
    }).join('');

    var ig = l.instagram ? '<a href="https://instagram.com/' + esc(l.instagram.replace(/^@/, '')) + '" target="_blank" rel="noopener">' + esc(l.instagram) + '</a>' : '<span class="lt-muted">—</span>';
    var site = l.site ? '<a href="' + (l.site.indexOf('http') === 0 ? esc(l.site) : 'https://' + esc(l.site)) + '" target="_blank" rel="noopener">' + esc(l.site) + '</a>' : '<span class="lt-muted">—</span>';

    detailBody.className = 'detail-body';
    detailBody.innerHTML =
      '<div class="detail-top">' +
        '<span class="lt-avatar">' + esc(iniciais(l.empresa)) + '</span>' +
        '<div><h2>' + esc(l.empresa) + '</h2>' +
        '<p class="detail-sub">' + esc(l.dono) + ' · entrou em ' + fmtDataLonga(l.created_at) + '</p></div>' +
      '</div>' +
      '<div style="margin-bottom:1.1rem">' + statusPill(l.status || 'novo') + '</div>' +
      '<div class="detail-grid">' +
        '<div class="detail-item"><div class="di-label">Nicho</div><div class="di-value">' + esc(l.nicho) + '</div></div>' +
        '<div class="detail-item"><div class="di-label">Interesse</div><div class="di-value">' + esc(l.interesse) + '</div></div>' +
        '<div class="detail-item"><div class="di-label">Instagram</div><div class="di-value">' + ig + '</div></div>' +
        '<div class="detail-item"><div class="di-label">Site</div><div class="di-value">' + site + '</div></div>' +
        (l.assunto ? '<div class="detail-item full"><div class="di-label">Veio de</div><div class="di-value">' + esc(l.assunto) + '</div></div>' : '') +
      '</div>' +
      '<div class="detail-field"><label>Status</label><select id="d-status">' + opts + '</select></div>' +
      '<div class="detail-field"><label>Notas</label><textarea id="d-notas" placeholder="Anotações sobre esse lead…">' + esc(l.notas || '') + '</textarea></div>' +
      '<div class="detail-actions">' +
        '<button class="btn-primary" id="d-save">Salvar</button>' +
        '<button class="btn-danger" id="d-del">Excluir</button>' +
      '</div>' +
      '<a class="detail-wa" href="' + waLink(l) + '" target="_blank" rel="noopener">Chamar no WhatsApp</a>';

    detailModal.classList.add('is-open');
    detailModal.setAttribute('aria-hidden', 'false');

    document.getElementById('d-save').addEventListener('click', function () {
      var campos = {
        status: document.getElementById('d-status').value,
        notas:  document.getElementById('d-notas').value.trim() || null
      };
      atualizarLead(id, campos).then(function (ok) {
        if (ok) { fecharDetalhe(); render(); toast('Lead atualizado'); }
      });
    });
    document.getElementById('d-del').addEventListener('click', function () {
      if (!confirm('Excluir o lead da ' + l.empresa + '? Essa ação não pode ser desfeita.')) return;
      excluirLead(id).then(function (ok) {
        if (ok) { fecharDetalhe(); render(); toast('Lead excluído'); }
      });
    });
  }

  function fecharDetalhe() {
    detailModal.classList.remove('is-open');
    detailModal.setAttribute('aria-hidden', 'true');
  }
  detailModal.querySelectorAll('[data-detail-close]').forEach(function (el) {
    el.addEventListener('click', fecharDetalhe);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && detailModal.classList.contains('is-open')) fecharDetalhe();
  });

  // ============ CONTROLES ============
  function setView(v, keepStatus) {
    state.view = v;
    if (v === 'kanban' && !keepStatus) state.status = 'all';
    render();
  }
  document.getElementById('vt-list').addEventListener('click', function () { setView('list', true); });
  document.getElementById('vt-kanban').addEventListener('click', function () { setView('kanban'); });

  var searchTimer;
  searchEl.addEventListener('input', function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () { state.search = searchEl.value.trim(); render(); }, 180);
  });
  sortEl.addEventListener('change', function () { state.sort = sortEl.value; render(); });

  // Sidebar mobile
  function fecharSidebarMobile() { shell.classList.remove('sb-open'); if (scrim) scrim.hidden = true; }
  document.getElementById('tb-menu').addEventListener('click', function () {
    shell.classList.toggle('sb-open');
    if (scrim) scrim.hidden = !shell.classList.contains('sb-open');
  });
  if (scrim) scrim.addEventListener('click', fecharSidebarMobile);
})();
