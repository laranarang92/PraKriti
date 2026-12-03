import "@fontsource/great-vibes/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "./style.css";
import config from "./config.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const el = (tag, text, cls) => {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null && text !== "") node.textContent = text;
  if (cls) node.className = cls;
  return node;
};

let toastTimer;
const showToast = (msg) => {
  const toast = $("#toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
};

if (config.siteTitle) document.title = config.siteTitle;
if (config.siteDescription) {
  $('meta[name="description"]')?.setAttribute("content", config.siteDescription);
}

$$("[data-text]").forEach((n) => {
  const val = n.dataset.text.split(".").reduce((o, k) => o?.[k], config);
  if (val) n.textContent = val;
  else n.remove();
});

$$("[data-bride]").forEach((n) => (n.textContent = config.bride.name));
$$("[data-groom]").forEach((n) => (n.textContent = config.groom.name));

$$("[data-photo]").forEach((img) => {
  const src = config.photos?.[img.dataset.photo];
  if (src) img.src = src;
});

const ART_PATHS = {
  haldi: "/art/haldi.png",
  rings: "/art/rings.png",
  disco: "/art/disco.png",
  wedding: "/art/wedding.png",
  sufi: "/art/sufi.png",
  sangeet: "/art/sufi.png",
};

const PIN_SVG = `<svg class="pin-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M8 14.2s4.5-4 4.5-7.7a4.5 4.5 0 1 0-9 0c0 3.7 4.5 7.7 4.5 7.7Z"/><circle cx="8" cy="6.5" r="1.5"/></svg>`;

const itineraryRoot = $("#itinerary-root");
(config.days || []).forEach((day) => {
  const band = el("div", "", "frame-band");
  const card = el("section", "", "paper-card paper-arch-both reveal");

  const topWreath = el("img", "", "wreath-top arch-header-wreath");
  topWreath.src = "/art/wreath-top.png";
  topWreath.alt = "";
  topWreath.setAttribute("aria-hidden", "true");
  card.append(topWreath);

  const inner = el("div", "", "card-inner");

  const titleBlock = el("div", "", "arch-title-block");
  if (day.eyebrow) titleBlock.append(el("p", day.eyebrow, "caps mini-label"));
  titleBlock.append(el("h2", day.title, "script-title"));
  inner.append(titleBlock);

  if (day.dateLine) inner.append(el("div", day.dateLine, "date-rule"));

  day.events.forEach((ev, idx) => {
    if (idx > 0) {
      inner.append(el("div", "", "mini-rule"));
    }

    const block = el("article", "", "event-block");

    if (ev.illustration) {
      const art = el("div", "", "event-art");
      const img = el("img");
      img.src = ART_PATHS[ev.illustration] || ev.illustration;
      img.alt = ev.name;
      art.append(img);
      block.append(art);
    }

    block.append(el("h3", ev.name, "event-name"));
    if (ev.subtitle) block.append(el("p", ev.subtitle, "caps event-sub"));
    if (ev.tagline) block.append(el("p", ev.tagline, "event-tagline"));

    if (ev.time) {
      const t = el("p", "", "event-time");
      t.append(el("span", ev.time));
      if (ev.timeNote) t.append(el("em", ev.timeNote));
      block.append(t);
    }

    if (ev.place) {
      const p = el("p", "", "event-place");
      p.innerHTML = PIN_SVG;
      p.append(el("span", ev.place));
      block.append(p);
    }

    if (ev.rituals?.length) {
      const split = el("div", "", "rituals-split");
      ev.rituals.forEach((r) => {
        const cell = el("div", "", "ritual-cell");
        cell.append(el("p", r.label, "caps"), el("p", r.time, "ritual-time"));
        split.append(cell);
      });
      block.append(split);
    }

    if (ev.attire) {
      const box = el("div", "", "attire-box");
      box.append(el("p", ev.attireLabel || "ATTIRE", "caps"), el("p", ev.attire));
      block.append(box);
    }

    inner.append(block);
  });

  const bottomWreath = el("img", "", "wreath-bottom");
  bottomWreath.src = "/art/wreath-bottom.png";
  bottomWreath.alt = "";
  bottomWreath.setAttribute("aria-hidden", "true");

  card.append(inner, bottomWreath);
  band.append(card);
  itineraryRoot.append(band);
});

// ============================================================================
// SAVE THE DATE STATUS BAR / COUNTDOWN
// ============================================================================
const statusBar = $("#status-bar");
const targetMs = Date.parse(config.saveTheDate?.countdownTarget || "");
if (!Number.isNaN(targetMs)) {
  const updateStatus = () => {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      statusBar.textContent = config.saveTheDate.startedStatus || "THE CELEBRATION HAS BEGUN";
      return;
    }
    const sec = Math.floor(diff / 1000);
    const d = Math.floor(sec / 86400);
    const h = String(Math.floor((sec / 3600) % 24)).padStart(2, "0");
    const m = String(Math.floor((sec / 60) % 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    statusBar.textContent = `${d} DAYS · ${h} HRS · ${m} MIN · ${s} SEC`;
  };
  updateStatus();
  setInterval(updateStatus, 1000);
} else {
  statusBar.textContent = config.saveTheDate?.fallbackStatus || "COUNTING DOWN TO FOREVER";
}

// ============================================================================
// VENUE MAP LINK & FAMILY LIST
// ============================================================================
const mapQuery = config.venue?.mapSearch || `${config.venue?.name || ""} ${config.venue?.address || ""}`.trim();
$("#map-link").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

if (config.family?.elders?.length) {
  config.family.elders.forEach((name) => $("#family-elders").append(el("li", name)));
} else {
  $("#family-section")?.remove();
}

// ============================================================================
// RSVP CONTACTS, TOGGLE BUTTONS 
// ============================================================================
const contactsWrap = $("#rsvp-contacts");
if (config.rsvp?.contacts?.length) {
  config.rsvp.contacts.forEach((c) => {
    if (c.label) contactsWrap.append(el("p", c.label));
  });
  const phones = el("div", "", "phones");
  config.rsvp.contacts.forEach((c) => {
    if (c.phone) {
      const a = el("a", c.phone);
      a.href = `tel:${c.phone.replace(/[^\d+]/g, "")}`;
      phones.append(a);
    }
  });
  if (phones.children.length) contactsWrap.append(phones);
}

const rsvpForm = $("#rsvp-form");
const replyInput = rsvpForm.querySelector('input[name="reply"]');
$$(".choice-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$(".choice-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    replyInput.value = btn.dataset.reply;
  });
});

rsvpForm.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const webhook = (config.rsvp?.sheetWebhookUrl || "").trim();
  if (!webhook || !webhook.includes("script.google.com")) {
    showToast("Set your Google Apps Script /exec URL in rsvp.sheetWebhookUrl in src/config.js.");
    return;
  }

  const f = new FormData(rsvpForm);
  const guest = String(f.get("guest") || "").trim();
  const reply = String(f.get("reply") || "");
  const count = String(f.get("count") || "1");
  const note = String(f.get("note") || "").trim();

  const submitBtn = rsvpForm.querySelector('button[type="submit"]');
  const originalLabel = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "SENDING...";

  try {
    const payload = new URLSearchParams({ guest, reply, count, note });

    const response = await fetch(webhook, {
      method: "POST",
      body: payload,
      redirect: "follow",
    });

    if (!response.ok) {
      throw new Error("RSVP request failed.");
    }

    const result = await response.json();

    if (result.success !== true) {
      throw new Error("RSVP was not recorded.");
    }
    rsvpForm.reset();
    replyInput.value = "Joyfully accepts";
    $$(".choice-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.reply === "Joyfully accepts")
    );
    showToast("Thank you! Your RSVP has been recorded.");
  } catch {
    showToast("Could not send RSVP right now. Please try again.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalLabel;
  }
});

// Monogram Initials 
const crestImg = $("#crest-img");
const monoText = $("#monogram-text");
if (config.closing?.crestImage && crestImg) {
  crestImg.src = config.closing.crestImage;
  monoText?.remove();
} else if (monoText) {
  const getInitial = (name) => {
    const letters = String(name || "").replace(/[^A-Za-z]/g, "");
    return letters ? letters[0].toUpperCase() : "♡";
  };
  const manualMono = config.closing?.monogram;
  monoText.textContent =
    manualMono ||
    `${getInitial(config.bride.name)}&${getInitial(config.groom.name)}`;
}

// ============================================================================
// AUDIO ("Alfaz") & ENVELOPE COVER OPENING
// ============================================================================
const song = $("#song");
const musicBtn = $("#music-btn");
const musicLabel = $("#music-label");
const songSrc = config.music?.src || "/music/alfaz.mp3";
const songName = config.music?.title || "Alfaz";
musicLabel.textContent = songName;

let trackReady = false;
song.src = songSrc;
song.addEventListener("canplay", () => (trackReady = true));

const playAlfaz = async () => {
  try {
    await song.play();
    song.volume = 0.05;
    const fade = setInterval(() => {
      if (song.paused || song.volume >= 0.85) {
        clearInterval(fade);
        return;
      }
      song.volume = Math.min(0.85, song.volume + 0.08);
    }, 120);
  } catch {
    if (!trackReady) {
      showToast("Add alfaz.mp3 into public/music/ to enable the song.");
    }
  }
};

song.addEventListener("playing", () => {
  musicBtn.classList.add("playing");
  musicLabel.textContent = `${songName} · Playing`;
});
song.addEventListener("pause", () => {
  musicBtn.classList.remove("playing");
  musicLabel.textContent = songName;
});

musicBtn.addEventListener("click", () => {
  if (song.paused) playAlfaz();
  else song.pause();
});

document.body.classList.add("locked");
$("#open").addEventListener("click", () => {
  playAlfaz();
  $("#cover").classList.add("opened");
  document.body.classList.remove("locked");
  setTimeout(() => $("#cover")?.remove(), 1300);
});

// ============================================================================
// SUBTLE SCROLL REVEAL
// ============================================================================
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }),
  { threshold: 0.06 }
);
$$(".reveal").forEach((node) => observer.observe(node));
