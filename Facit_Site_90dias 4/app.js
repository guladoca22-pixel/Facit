/* ========================================================================
   FACIT · site app · filtros + render
   ======================================================================== */

(function () {
  const D = window.FACIT_DATA;
  if (!D) { console.error("FACIT_DATA missing"); return; }

  /* ---------------- helpers ---------------- */
  const slug = (s) => (s || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "");

  const escape = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[c]));

  const pilarClass = (p) => slug(p);

  /* ---------------- POSTS ---------------- */
  const posts = D.posts;
  const postsState = { fase: "todas", pilar: "todos", query: "" };

  function filterPosts() {
    const q = postsState.query.trim().toLowerCase();
    return posts.filter(p => {
      if (postsState.fase !== "todas" && p.fase !== postsState.fase) return false;
      if (postsState.pilar !== "todos" && p.pilar !== postsState.pilar) return false;
      if (q) {
        const blob = (p.tema + " " + p.gancho + " " + p.cta + " " + p.formato).toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }

  function renderPosts() {
    const filtered = filterPosts();
    const host = document.getElementById("posts-table");
    const countEl = document.getElementById("posts-count");
    countEl.textContent = `${filtered.length} post${filtered.length === 1 ? "" : "s"} · ${postsState.fase === "todas" ? "todas fases" : postsState.fase} · ${postsState.pilar === "todos" ? "todos pilares" : postsState.pilar}${postsState.query ? " · busca \"" + postsState.query + "\"" : ""}`;

    if (!filtered.length) {
      host.innerHTML = '<div class="empty-state">Nenhum post bate com esses filtros.</div>';
      return;
    }

    const rows = filtered.map(p => {
      const dclass = pilarClass(p.pilar);
      return `
        <tr>
          <td><div class="dia-cell ${dclass}">${p.dia}</div></td>
          <td><span class="format-chip">${escape(p.formato)}</span></td>
          <td><span class="pilar-tag ${dclass}">${escape(p.pilar)}</span></td>
          <td>${escape(p.fase)}</td>
          <td><strong>${escape(p.tema)}</strong></td>
          <td class="gancho">“${escape(p.gancho)}”</td>
          <td class="cta-inline">${escape(p.cta)}</td>
        </tr>`;
    }).join("");

    host.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Dia</th><th>Formato</th><th>Pilar</th><th>Fase</th>
            <th>Tema</th><th>Gancho</th><th>CTA</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>`;
  }

  /* ---------------- STORYS ---------------- */
  const storys = D.storys;
  const storysState = { slot: "todos", dia: "" };

  function filterStorys() {
    return storys.filter(s => {
      if (storysState.slot !== "todos" && s.slot !== storysState.slot) return false;
      if (storysState.dia) {
        const n = Number(storysState.dia);
        if (!Number.isFinite(n)) return true;
        if (s.dia !== n) return false;
      }
      return true;
    });
  }

  function renderStorys() {
    const filtered = filterStorys();
    const host = document.getElementById("storys-grid");
    const countEl = document.getElementById("storys-count");
    countEl.textContent = `${filtered.length} stor${filtered.length === 1 ? "y" : "ys"} · ${storysState.slot === "todos" ? "todos slots" : storysState.slot}${storysState.dia ? " · dia " + storysState.dia : ""}`;

    if (!filtered.length) {
      host.innerHTML = '<div class="empty-state">Nenhum story bate com esses filtros.</div>';
      return;
    }

    host.innerHTML = filtered.map(s => {
      const slotCls = slug(s.slot);
      return `
        <div class="story-card">
          <div class="hd">
            <div class="dia">Dia ${s.dia}</div>
            <span class="slot-tag ${slotCls}">${escape(s.slot)}</span>
          </div>
          <h4>${escape(s.tema)}</h4>
          <div class="desc">${escape(s.descricao)}</div>
          <div class="rec">${escape(s.recursos)}</div>
        </div>`;
    }).join("");
  }

  /* ---------------- ROTEIROS ---------------- */
  const roteiros = D.roteiros;
  const roteirosState = { tipo: "todos", query: "" };

  function filterRoteiros() {
    const q = roteirosState.query.trim().toLowerCase();
    return roteiros.filter(r => {
      if (roteirosState.tipo !== "todos") {
        // 'Reaproveit.' abbreviation must match 'Reaproveitamento'
        const want = roteirosState.tipo;
        const tipo = r.tipo || "";
        if (!tipo.toLowerCase().startsWith(want.toLowerCase())) return false;
      }
      if (q) {
        const blob = (r.titulo + " " + r.producao + " " + r.narracao + " " + r.cta).toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }

  function renderRoteiros() {
    const filtered = filterRoteiros();
    const host = document.getElementById("roteiros-grid");
    const countEl = document.getElementById("roteiros-count");
    countEl.textContent = `${filtered.length} roteiro${filtered.length === 1 ? "" : "s"} · ${roteirosState.tipo === "todos" ? "todos tipos" : roteirosState.tipo}${roteirosState.query ? " · busca \"" + roteirosState.query + "\"" : ""}`;

    if (!filtered.length) {
      host.innerHTML = '<div class="empty-state">Nenhum roteiro bate com esses filtros.</div>';
      return;
    }

    host.innerHTML = filtered.map(r => {
      const tcls = slug(r.tipo);
      return `
        <div class="roteiro ${tcls}">
          <div class="top">
            <span class="tipo">${escape(r.tipo)}</span>
            <span class="dur">${escape(r.duracao)}</span>
          </div>
          <h4>${escape(r.titulo)}</h4>
          <div class="body">
            <div class="row">
              <span class="key">Produção</span>
              <span class="val">${escape(r.producao)}</span>
            </div>
            <div class="row narr">
              <span class="key">Narração / texto na tela</span>
              <span class="val">${escape(r.narracao)}</span>
            </div>
            <div class="row cta">
              <span class="key">CTA</span>
              <span class="val">${escape(r.cta)}</span>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  /* ---------------- HASHTAGS ---------------- */
  function renderHashtags() {
    const host = document.getElementById("hashtags-grid");
    host.innerHTML = D.hashtags.map(h => {
      const cls = slug(h.pilar);
      const tags = h.tags.map(t => `<span class="tag" data-copy="${escape(t)}">${escape(t)}</span>`).join("");
      return `
        <div class="hashtag-block ${cls}">
          <h3>${escape(h.pilar)}</h3>
          <div class="tags">${tags}</div>
          <button class="copy-all" data-copy-all="${escape(h.tags.join(' '))}">Copiar tudo</button>
        </div>`;
    }).join("");

    // copy interactions
    host.querySelectorAll(".tag").forEach(el => {
      el.addEventListener("click", () => {
        navigator.clipboard?.writeText(el.dataset.copy).catch(()=>{});
        flashTag(el);
      });
    });
    host.querySelectorAll(".copy-all").forEach(btn => {
      btn.addEventListener("click", () => {
        navigator.clipboard?.writeText(btn.dataset.copyAll).catch(()=>{});
        flashBtn(btn);
      });
    });
  }

  function flashTag(el) {
    const prev = el.textContent;
    el.textContent = "copiado ✓";
    el.style.background = "var(--accent)"; el.style.color = "var(--white)"; el.style.borderColor = "var(--accent)";
    setTimeout(() => {
      el.textContent = prev;
      el.style.background = ""; el.style.color = ""; el.style.borderColor = "";
    }, 1000);
  }
  function flashBtn(btn) {
    const prev = btn.textContent;
    btn.textContent = "✓ copiado";
    btn.style.background = "var(--accent)"; btn.style.color = "var(--white)"; btn.style.borderColor = "var(--accent)";
    setTimeout(() => {
      btn.textContent = prev;
      btn.style.background = ""; btn.style.color = ""; btn.style.borderColor = "";
    }, 1200);
  }

  /* ---------------- filter wiring ---------------- */
  function wireFilters(container, onChange) {
    const chips = container.querySelectorAll(".chip[data-filter]");
    chips.forEach(c => {
      c.addEventListener("click", () => {
        const group = c.dataset.filter;
        container.querySelectorAll(`.chip[data-filter="${group}"]`).forEach(x => x.classList.remove("active"));
        c.classList.add("active");
        onChange(group, c.dataset.value);
      });
    });
  }

  // Posts
  const postsSection = document.getElementById("calendario");
  wireFilters(postsSection, (g, v) => { postsState[g] = v; renderPosts(); });
  document.getElementById("posts-search").addEventListener("input", (e) => {
    postsState.query = e.target.value;
    renderPosts();
  });

  // Storys
  const storysSection = document.getElementById("storys");
  wireFilters(storysSection, (g, v) => { storysState[g] = v; renderStorys(); });
  document.getElementById("storys-dia").addEventListener("input", (e) => {
    storysState.dia = e.target.value;
    renderStorys();
  });

  // Roteiros
  const roteirosSection = document.getElementById("roteiros");
  wireFilters(roteirosSection, (g, v) => { roteirosState[g] = v; renderRoteiros(); });
  document.getElementById("roteiros-search").addEventListener("input", (e) => {
    roteirosState.query = e.target.value;
    renderRoteiros();
  });

  // initial renders
  renderPosts();
  renderStorys();
  renderRoteiros();
  renderHashtags();
})();
