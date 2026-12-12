/* =========================================================
   LINK DE INSCRIÇÃO — troque aqui e todos os botões mudam.
   ========================================================= */
const LINK_INSCRICAO = "https://chat.whatsapp.com/DMgoVEI4xfc9PntJh9Azhw";

/* Data do workshop: 15/12/2026 às 19h (Brasília, UTC-3) */
const DATA_WORKSHOP = new Date("2026-12-15T19:00:00-03:00");

(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Botões de inscrição
  document.querySelectorAll(".js-cta").forEach((a) => {
    a.href = LINK_INSCRICAO;
    if (/^https?:/.test(LINK_INSCRICAO)) { a.target = "_blank"; a.rel = "noopener"; }
    // Meta Pixel: clique para entrar no grupo do WhatsApp
    a.addEventListener("click", () => {
      if (typeof fbq === "function") fbq("track", "Lead", { content_name: "Grupo WhatsApp - Workshop 3 Pilares" });
    });
  });

  requestAnimationFrame(() => document.body.classList.add("loaded"));

  /* Aparecer ao rolar */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* Barra de leitura, parallax, botão fixo */
  const bar = document.querySelector(".progress span");
  const sticky = document.getElementById("sticky");
  const hero = document.getElementById("topo");
  const finalSec = document.querySelector(".final");
  const parallax = [...document.querySelectorAll(".parallax img")];
  let ticking = false;
  function onScroll() {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    const past = hero.getBoundingClientRect().bottom < 0;
    const atEnd = finalSec.getBoundingClientRect().top < innerHeight * 0.6;
    sticky.classList.toggle("show", past && !atEnd);
    if (!reduce) {
      parallax.forEach((img) => {
        const r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        img.style.transform = `translate3d(0, ${(-p * 6 - 5).toFixed(2)}%, 0)`;
      });
    }
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* Menu: item ativo */
  const links = [...document.querySelectorAll(".nav__links a")];
  const secs = links.map((a) => document.querySelector(a.getAttribute("href")));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach((s) => s && spy.observe(s));

  /* Você se identifica */
  const checks = [...document.querySelectorAll(".checks button")];
  const msgs = ["Toque no que você vive hoje.", "Um ponto de atenção.", "Dois pontos. Não é falta de técnica.", "Seu negócio pede estratégia. É disso que o workshop trata."];
  const count = document.getElementById("count"), cbar = document.getElementById("bar"), msg = document.getElementById("msg");
  checks.forEach((b) => b.addEventListener("click", () => {
    b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
    const n = checks.filter((x) => x.getAttribute("aria-pressed") === "true").length;
    count.textContent = n;
    cbar.style.width = (n / 8) * 100 + "%";
    msg.textContent = msgs[Math.min(n, 3)];
  }));

  /* Mapa do workshop */
  const PILAR = { 1: "Mentalidade", 2: "Posicionamento e Autoridade", 3: "Captação e Conversão" };
  const DORES = [
    { t: "Só chega paciente por indicação", dor: "Agenda imprevisível, mês a mês.", cam: "Autoridade e canais próprios de captação.", che: "Previsibilidade na agenda.", p: [2, 3] },
    { t: "Posto, mas não vira paciente", dor: "Muito conteúdo, poucos atendimentos.", cam: "Posicionamento que gera autoridade e atrai as pessoas certas.", che: "Conteúdo conectado à agenda.", p: [2, 3] },
    { t: "Perguntam o valor e somem", dor: "Conversas que não viram contratação.", cam: "Segurança para cobrar e condução comercial: valor antes do preço.", che: "Segurança para fechar.", p: [1, 3] },
    { t: "Tudo depende de mim", dor: "Agenda cheia, faturamento parado.", cam: "Mentalidade de dona do negócio para decidir onde investir seu tempo.", che: "Crescer sem trabalhar mais horas.", p: [1] },
    { t: "Presa aos planos de saúde", dor: "Valores baixos e pouca liberdade na rotina.", cam: "Mentalidade e posicionamento para crescer no particular.", che: "Autonomia para decidir como e quanto atende.", p: [1, 2] },
    { t: "Recém-formada, sem pacientes", dor: "Não sabe por onde começar a conquistar pacientes.", cam: "Mentalidade, autoridade e os primeiros caminhos de captação.", che: "Começar com direção.", p: [1, 2, 3] },
  ];
  const pains = document.getElementById("pains");
  const card = document.getElementById("paincard");
  const fill = document.getElementById("trailFill");
  const nodes = [...document.querySelectorAll(".trail li")];
  const pD = document.getElementById("pDor"), pC = document.getElementById("pCaminho"), pH = document.getElementById("pChegada"), pP = document.getElementById("pPilares");
  const btns = DORES.map((d, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("role", "tab");
    b.innerHTML = `<small>${String(i + 1).padStart(2, "0")}</small>${d.t}<span class="timer"></span>`;
    b.addEventListener("click", () => { stopAuto(); select(i); });
    pains.appendChild(b);
    return b;
  });
  let current = 0, auto = !reduce, timer = null, lightTimers = [];

  function select(i) {
    current = i;
    const d = DORES[i];
    btns.forEach((b, j) => {
      b.setAttribute("aria-selected", j === i);
      const t = b.querySelector(".timer");
      t.classList.remove("run");
      if (j === i && auto) { void t.offsetWidth; t.classList.add("run"); }
    });
    pD.textContent = d.dor; pC.textContent = d.cam; pH.textContent = d.che;
    pP.innerHTML = d.p.map((n) => `<span>Pilar 0${n} · ${PILAR[n]}</span>`).join("");
    card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap");

    // linha dourada percorre a trilha
    lightTimers.forEach(clearTimeout); lightTimers = [];
    nodes.forEach((n) => { n.classList.remove("lit"); n.classList.toggle("dim", !(n.dataset.node === "start" || n.dataset.node === "end" || d.p.includes(+n.dataset.node))); });
    if (reduce) {
      fill.style.setProperty("--p", 100);
      nodes.forEach((n) => { if (!n.classList.contains("dim")) n.classList.add("lit"); });
      return;
    }
    fill.style.transition = "none"; fill.style.setProperty("--p", 0); void fill.offsetWidth; fill.style.transition = "";
    requestAnimationFrame(() => fill.style.setProperty("--p", 100));
    nodes.forEach((n, k) => {
      if (n.classList.contains("dim")) return;
      lightTimers.push(setTimeout(() => n.classList.add("lit"), 60 + k * 360));
    });
  }
  function next() { select((current + 1) % DORES.length); }
  function startAuto() { if (!auto) return; clearInterval(timer); timer = setInterval(next, 6000); }
  function stopAuto() {
    auto = false; clearInterval(timer);
    btns.forEach((b) => b.querySelector(".timer").classList.remove("run"));
  }
  // começa quando o mapa aparece na tela
  let started = false;
  new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting && !started) { started = true; select(0); startAuto(); } });
  }, { threshold: 0.25 }).observe(document.getElementById("mapa"));
  select(0);

  /* Fotos de reconhecimento que ainda não existem */
  document.querySelectorAll(".award__img img").forEach((img) => {
    const miss = () => img.parentElement.classList.add("missing");
    if (img.complete && img.naturalWidth === 0) miss();
    img.addEventListener("error", miss);
  });

  /* Contagem regressiva */
  const cd = document.getElementById("countdown");
  const el = { d: document.getElementById("cdD"), h: document.getElementById("cdH"), m: document.getElementById("cdM"), s: document.getElementById("cdS") };
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    let diff = DATA_WORKSHOP - Date.now();
    if (diff <= 0) { cd.innerHTML = '<p class="started">O WORKSHOP JÁ COMEÇOU</p>'; return; }
    diff = Math.floor(diff / 1000);
    el.d.textContent = pad(Math.floor(diff / 86400));
    el.h.textContent = pad(Math.floor((diff % 86400) / 3600));
    el.m.textContent = pad(Math.floor((diff % 3600) / 60));
    el.s.textContent = pad(diff % 60);
    setTimeout(tick, 1000);
  }
  tick();
})();
