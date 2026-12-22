const body = document.body;
const dialog = document.querySelector("#customize-dialog");
const namesForm = document.querySelector("#names-form");
const inputGroom = document.querySelector("#input-groom");
const inputBride = document.querySelector("#input-bride");
const templateButton = document.querySelector("#template-open");
const themeTrigger = document.querySelector("#theme-trigger");
const themeMenu = document.querySelector("#theme-menu");

function setNames(groom, bride, persist = true) {
  const first = groom.trim() || "Raghav";
  const second = bride.trim() || "Siya";
  ["groom-name", "intro-groom", "formal-groom", "story-groom"].forEach((id) => {
    document.getElementById(id).textContent = first;
  });
  ["bride-name", "intro-bride", "formal-bride", "story-bride"].forEach((id) => {
    document.getElementById(id).textContent = second;
  });
  document.querySelector("#story-couple").textContent = `${first} & ${second}`;
  document.querySelector("#thank-you-names").textContent = `${first} and ${second}`;
  document.querySelector("#wedding-hashtag").textContent = `#${first.replace(/\s+/g, "")}Weds${second.replace(/\s+/g, "")}`;
  document.title = `${first} & ${second} — Wedding Invitation`;
  inputGroom.value = first;
  inputBride.value = second;
  if (persist) localStorage.setItem("ram-mandir-invitation-names", JSON.stringify({ groom: first, bride: second }));
}

try {
  const savedNames = JSON.parse(localStorage.getItem("ram-mandir-invitation-names") || "null");
  if (savedNames?.groom && savedNames?.bride) setNames(savedNames.groom, savedNames.bride, false);
  const savedTheme = localStorage.getItem("ram-mandir-invitation-theme");
  if (["temple", "marigold", "ivory"].includes(savedTheme)) body.dataset.theme = savedTheme;
} catch {
  // The invitation still works when browser storage is unavailable.
}

document.querySelector("#open-invitation").addEventListener("click", () => {
  const cover = document.querySelector("#intro-gate");
  body.classList.add("opened");
  cover.classList.add("is-open");
  cover.setAttribute("aria-hidden", "true");
  window.setTimeout(() => cover.remove(), 1050);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function openCustomize(source) {
  templateButton.dataset.source = source;
  document.querySelector("#save-names").innerHTML = source === "template" ? 'Start with this design <span>→</span>' : 'Save names <span>→</span>';
  dialog.showModal();
  inputGroom.focus();
}

document.querySelector("#name-open").addEventListener("click", () => openCustomize("names"));
templateButton.addEventListener("click", () => openCustomize("template"));
namesForm.addEventListener("submit", (event) => {
  event.preventDefault();
  setNames(inputGroom.value, inputBride.value);
  if (templateButton.dataset.source === "template") {
    templateButton.textContent = "Template selected ✓";
    templateButton.classList.add("template-ready");
  }
  dialog.close();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

themeTrigger.addEventListener("click", () => {
  themeMenu.hidden = !themeMenu.hidden;
  themeTrigger.setAttribute("aria-expanded", String(!themeMenu.hidden));
});
themeMenu.querySelectorAll("[data-theme-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    body.dataset.theme = button.dataset.themeChoice;
    localStorage.setItem("ram-mandir-invitation-theme", button.dataset.themeChoice);
    themeMenu.hidden = true;
    themeTrigger.setAttribute("aria-expanded", "false");
  });
});
document.addEventListener("click", (event) => {
  if (!themeMenu.hidden && !themeMenu.contains(event.target) && !themeTrigger.contains(event.target)) {
    themeMenu.hidden = true;
    themeTrigger.setAttribute("aria-expanded", "false");
  }
});

function updateCountdown() {
  const weddingDate = new Date("2027-12-12T19:30:00+05:30");
  const delta = Math.max(0, weddingDate.getTime() - Date.now());
  const days = Math.floor(delta / 86400000);
  const hours = Math.floor((delta % 86400000) / 3600000);
  const minutes = Math.floor((delta % 3600000) / 60000);
  document.querySelector("#days-left").textContent = String(days).padStart(3, "0");
  document.querySelector("#hours-left").textContent = String(hours).padStart(2, "0");
  document.querySelector("#minutes-left").textContent = String(minutes).padStart(2, "0");
}
updateCountdown();
window.setInterval(updateCountdown, 60000);

const gallerySlides = [
  { label: "The proposal", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1500&q=85", position: "center 55%", filter: "saturate(.92)" },
  { label: "A day to remember", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1500&q=85", position: "center 52%", filter: "sepia(.08) saturate(.95)" },
  { label: "The celebration", image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1500&q=85", position: "center 48%", filter: "saturate(1.05)" },
  { label: "Golden hour", image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1500&q=85", position: "center 54%", filter: "sepia(.08) saturate(1.04)" },
  { label: "A little forever", image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1500&q=85", position: "center 55%", filter: "saturate(.9)" },
  { label: "Together, always", image: "https://images.unsplash.com/photo-1519225421980-888cb2b3b4a4?auto=format&fit=crop&w=1500&q=85", position: "center 52%", filter: "sepia(.05) saturate(1.08)" },
];
let galleryIndex = 0;
const galleryImage = document.querySelector("#gallery-image");
const galleryCaption = document.querySelector("#gallery-caption");
const galleryCount = document.querySelector("#gallery-count");
const dots = document.querySelector("#gallery-dots");
function showGallerySlide(index) {
  galleryIndex = (index + gallerySlides.length) % gallerySlides.length;
  const slide = gallerySlides[galleryIndex];
  galleryImage.style.backgroundImage = `linear-gradient(#40251808,#40251808), url("${slide.image}")`;
  galleryImage.style.backgroundPosition = slide.position;
  galleryImage.style.filter = slide.filter;
  galleryImage.setAttribute("aria-label", slide.label);
  galleryCaption.textContent = slide.label;
  galleryCount.innerHTML = `${galleryIndex + 1}&nbsp; / &nbsp;${gallerySlides.length}`;
  dots.querySelectorAll("button").forEach((button, dotIndex) => {
    button.setAttribute("aria-current", String(dotIndex === galleryIndex));
  });
}
gallerySlides.forEach((slide, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", `Show ${slide.label}`);
  button.setAttribute("aria-current", String(index === 0));
  button.addEventListener("click", () => showGallerySlide(index));
  dots.append(button);
});
document.querySelector("#gallery-prev").addEventListener("click", () => showGallerySlide(galleryIndex - 1));
document.querySelector("#gallery-next").addEventListener("click", () => showGallerySlide(galleryIndex + 1));
showGallerySlide(0);

document.querySelector("#rsvp-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const guest = document.querySelector("#rsvp-name").value.trim();
  document.querySelector("#rsvp-feedback").textContent = `Thank you${guest ? `, ${guest}` : ""} — your RSVP preview is ready.`;
});

async function copyText(value, feedback) {
  try {
    await navigator.clipboard.writeText(value);
    feedback.textContent = feedback.tagName === "BUTTON" ? "COPIED!" : "Copied to clipboard";
  } catch {
    feedback.textContent = value;
  }
  if (feedback.tagName === "BUTTON") {
    window.setTimeout(() => { feedback.textContent = "COPY HASHTAG"; }, 1600);
  }
}
document.querySelector("#copy-hashtag").addEventListener("click", () => {
  copyText(document.querySelector("#wedding-hashtag").textContent, document.querySelector("#copy-hashtag"));
});
document.querySelector("#share-button").addEventListener("click", () => {
  copyText(window.location.href, document.querySelector("#share-feedback"));
});

const hero = document.querySelector("#welcome");
const heroArt = document.querySelector(".hero-art");
const heroCopy = document.querySelector(".hero-copy");
const progressBar = document.querySelector("#scroll-progress-bar");
const revealTargets = document.querySelectorAll(".invitation-page > section:not(.hero), .family-card, .good-to-know, .event-card, .gallery-frame, .rsvp-form, .special-names span");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealTargets.forEach((target) => target.classList.add("scroll-reveal", "is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.13, rootMargin: "0px 0px -7% 0px" });
  revealTargets.forEach((target, index) => {
    target.classList.add("scroll-reveal");
    target.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 90}ms`);
    revealObserver.observe(target);
  });
}

let scrollFrame = 0;
function updateScrollMotion() {
  scrollFrame = 0;
  const scrollTop = Math.max(0, window.scrollY);
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  progressBar.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
  const heroDistance = Math.min(scrollTop, hero.offsetHeight);
  heroArt.style.setProperty("--temple-shift", `${-heroDistance * 0.24}px`);
  const ramp = document.querySelector(".mandir-ramp");
  if (ramp) ramp.style.setProperty("--ramp-shift", `${-heroDistance * 0.055}px`);
  heroCopy.style.transform = `translate3d(0, ${heroDistance * 0.1}px, 0)`;
  heroCopy.style.opacity = String(Math.max(0, 1 - heroDistance / (hero.offsetHeight * 0.82)));
}
window.addEventListener("scroll", () => {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(updateScrollMotion);
}, { passive: true });
updateScrollMotion();


// A light drift of marigold and rose petals, kept subtle and motion-safe.
(() => {
  const layer = document.querySelector("#ambient-petals");
  if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const count = window.matchMedia("(max-width: 700px)").matches ? 10 : 18;
  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${(i * 37 + 7) % 100}%`;
    petal.style.setProperty("--fall-time", `${11 + (i % 7) * 1.8}s`);
    petal.style.setProperty("--fall-delay", `${-((i * 2.7) % 19)}s`);
    petal.style.setProperty("--drift", `${((i * 19) % 100) - 50}px`);
    petal.style.opacity = String(0.45 + (i % 4) * 0.1);
    layer.append(petal);
  }
})();
