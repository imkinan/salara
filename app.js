(() => {
  "use strict";
  const find = selector => document.querySelector(selector);
  const list = selector => Array.from(document.querySelectorAll(selector));
  const root = document.documentElement;
  const nav = find("#navigation");
  const menu = find(".menu");
  const stagePhoto = find("#product-photo");
  const steps = list(".stages details");
  const storeKey = "salara-language";
  const desc = find('meta[name="description"]');
  const metaID = [document.title, desc.content];
  const metaEN = ["Salara — Dried Salak from Lumajang", "Discover Salara, a dried snake fruit snack from Lumajang, East Java. Meet pondoh salak and explore the waterfalls of Pronojiwo."];
  let language = "id";
  const t = (id, en) => language === "en" ? en : id;

  // Sumber bahasa Indonesia ada langsung di HTML. Bahasa Inggris pada atribut data-*.
  const translations = [];
  for (const [key, attr] of [["en", null], ["alt", "alt"], ["label", "aria-label"]]) {
    for (const el of list("[data-" + key + "]")) {
      const id = attr ? el.getAttribute(attr) : el.textContent;
      const en = el.dataset[key];
      translations.push(() => {
        if (attr) el.setAttribute(attr, t(id, en));
        else el.textContent = t(id, en);
      });
    }
  }
  function readLanguage() {
    const query = new URLSearchParams(location.search).get("lang");
    if (["en", "id"].includes(query)) return query;
    try { if (localStorage.getItem(storeKey) === "en") return "en"; } catch {}
    return "id";
  }
  function switchLanguage(value, remember = false) {
    language = value === "en" ? "en" : "id";
    root.lang = language;
    translations.forEach(update => update());
    [document.title, desc.content] = t(metaID, metaEN);
    list("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(language === b.dataset.lang)));
    showProduct();
    setupContact();
    if (remember) {
      try { localStorage.setItem(storeKey, language); } catch {}
      if (location.protocol !== "file:") {
        const link = new URL(location.href);
        link.searchParams.set("lang", language);
        try { history.replaceState(null, "", link); } catch {}
      }
    }
    updateNav();
  }
  list("[data-lang]").forEach(b => b.addEventListener("click", () => switchLanguage(b.dataset.lang, true)));

  function setupContact() {
    const phone = String(window.SALARA?.whatsapp || "").trim();
    const contact = find("#contact");
    contact.hidden = !/^[1-9][0-9]{7,14}$/.test(phone);
    if (!contact.hidden) {
      const text = t("Halo Salara! Saya ingin mengetahui lebih lanjut tentang salak kering Lumajang.", "Hello Salara! I would like to learn more about your dried salak from Lumajang.");
      contact.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
    }
  }

  // Navigasi halaman dan menu layar kecil.
  function toggleNav(open) {
    nav.classList.toggle("visible", open);
    menu.setAttribute("aria-expanded", String(open));
  }
  menu.addEventListener("click", () => toggleNav(!nav.classList.contains("visible")));
  document.addEventListener("click", event => {
    if (!menu.contains(event.target)) toggleNav(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("visible")) {
      toggleNav(false);
      menu.focus();
    }
  });
  document.addEventListener("focusin", e => {
    if (!e.target.closest(".site-header")) toggleNav(false);
  });
  const sections = list("main > section");
  const links = list("#navigation a");
  function updateNav() {
    const threshold = find("header").offsetHeight + innerHeight * 0.24;
    const atEnd = scrollY + innerHeight >= root.scrollHeight - 3;
    let current = sections.filter(s => s.getBoundingClientRect().top <= threshold).pop() || sections[0];
    if (atEnd) current = sections[sections.length - 1];
    links.forEach(link => {
      if (link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateNav, {passive:true});
  window.addEventListener("resize", () => {
    if (innerWidth > 935) toggleNav(false);
    updateNav();
  });
  window.addEventListener("load", updateNav);

  // Rincian produk sekaligus memilih gambar yang ditampilkan.
  const alternatives = {
    kebun: ["Ilustrasi setandan salak segar", "A bunch of fresh salak"],
    salak: ["Ilustrasi semangkuk potongan salak kering", "A bowl of dried salak pieces"],
    salara: ["Rancangan kemasan Salara", "Salara pouch concept"]
  };
  let photoKey = steps.find(s => s.open).dataset.img;
  function showProduct() {
    const path = "assets/" + photoKey + ".webp";
    if (stagePhoto.getAttribute("src") !== path) stagePhoto.src = path;
    stagePhoto.classList.toggle("pack", photoKey === "salara");
    stagePhoto.alt = t(...alternatives[photoKey]);
  }
  steps.forEach(step => step.addEventListener("toggle", () => {
    if (!step.open) return;
    steps.filter(s => s !== step).forEach(s => { s.open = false; });
    photoKey = step.dataset.img;
    showProduct();
  }));

  // Cerita foto. Pemutaran dimulai hanya ketika pengunjung meminta.
  const scenes = [
    { image: "sewu",
      id: ["Di balik air terjun", "Di Pronojiwo, jalan menuju Air Terjun Kapas Biru melintasi kebun salak. Buah yang menginspirasi Salara tumbuh di kawasan ini."],
      en: ["Beyond the falls", "In Pronojiwo, the trail to Kapas Biru waterfall winds through a salak grove. This is where you can see the fruit that inspired Salara."] },
    { image: "kebun",
      id: ["Kenal salak pondoh?", "Di pangkal pelepah berduri, salak tumbuh dalam tandan. Kupas kulitnya yang bersisik dan kamu akan menemukan daging buah yang manis dan renyah."],
      en: ["Meet pondoh salak", "Salak grows in clusters at the foot of a spiny palm. The scaly skin gives it the name snake fruit. Inside, the flesh is sweet and crisp."] },
    { image: "salak",
      id: ["Sepotong untuk dicoba", "Bagaimana kalau teman di rumah juga bisa mencicipi buah ini? Dari pertanyaan itu, kami mulai mengembangkan potongan salak kering."],
      en: ["A taste to share", "What if friends back home could try the fruit too? That question led us to start making bite-sized pieces of dried salak."] },
    { image: "salara",
      id: ["Buah tangan dari Lumajang", "Itulah ide di balik Salara. Kami ingin setiap bungkusnya mengingatkanmu pada kebun salak di lereng Semeru."],
      en: ["A gift from Lumajang", "That’s the idea behind Salara. We want each pouch to bring back memories of the salak groves on the slopes of Mount Semeru."] }
  ];
  const dialog = find("#story");
  const previous = find(".previous");
  const next = find(".next");
  const play = find(".play-toggle");
  const bars = [], slides = [];
  let index = 0, playing = false, elapsed = 0, lastTime = 0, frameId;
  const duration = 8200;
  function prepare() {
    if (slides.length) return;
    scenes.forEach(scene => {
      const bar = document.createElement("i");
      const track = document.createElement("span");
      track.append(bar);
      find(".timeline").append(track);
      const img = new Image();
      img.alt = "";
      img.src = "assets/" + scene.image + ".webp";
      find(".frames").append(img);
      slides.push(img);
      bars.push(bar);
    });
  }
  function drawProgress() {
    bars.forEach((bar, n) => bar.style.transform = "scaleX(" + (n < index ? 1 : n === index ? elapsed / duration : 0) + ")");
  }
  function selectScene(n) {
    index = Math.max(0, Math.min(n, scenes.length - 1));
    elapsed = 0;
    lastTime = performance.now();
    slides.forEach((s, i) => s.classList.toggle("show", i === index));
    const [title, body] = scenes[index][language];
    find(".scene h2").textContent = title;
    find(".scene p").textContent = body;
    previous.disabled = index === 0;
    next.textContent = index === scenes.length - 1 ? t("Selesai", "Finish") : t("Berikutnya", "Next");
    drawProgress();
  }
  function tick(now) {
    if (!playing || !dialog.open) return;
    elapsed += Math.max(now - lastTime, 0);
    lastTime = now;
    if (elapsed >= duration) {
      if (index === scenes.length - 1) {
        elapsed = duration;
        drawProgress();
        setPlaying(false);
        return;
      }
      selectScene(index + 1);
    }
    drawProgress();
    frameId = requestAnimationFrame(tick);
  }
  function setPlaying(value) {
    playing = value;
    cancelAnimationFrame(frameId);
    if (value) {
      if (elapsed === duration) selectScene(0);
      lastTime = performance.now();
      frameId = requestAnimationFrame(tick);
    }
    play.setAttribute("aria-label", value ? t("Jeda", "Pause") : elapsed === duration ? t("Putar ulang", "Replay") : t("Putar", "Play"));
    play.querySelector("use").setAttribute("href", value ? "#pause" : "#play");
  }
  find("#story-open").addEventListener("click", () => {
    prepare();
    selectScene(0);
    dialog.showModal();
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  });
  find(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => setPlaying(false));
  previous.addEventListener("click", () => { selectScene(index - 1); setPlaying(playing); });
  next.addEventListener("click", () => index < scenes.length - 1 ? selectScene(index + 1) : dialog.close());
  play.addEventListener("click", () => setPlaying(!playing));
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") next.click();
    if (event.key === "ArrowLeft") previous.click();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && dialog.open) setPlaying(false);
  });
  switchLanguage(readLanguage());
})();
