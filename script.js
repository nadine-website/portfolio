const gridBtn = document.querySelector(".view-toggle__grid");
const singleBtn = document.querySelector(".view-toggle__single");
const editorialFilterBtn = document.querySelector(".category-filter__editorial");
const identityFilterBtn = document.querySelector(".category-filter__identity");
const grid = document.querySelector(".project-grid");
let activeCategoryFilter = null;
const infoPanel = document.querySelector(".info-panel");
const projectPanel = document.querySelector(".project-panel");
const projectGallery = document.querySelector(".project-gallery");
const projectTitle = document.querySelector(".project-meta__title");
const projectCategories = document.querySelector(".project-meta__categories");
const projectDesc = document.querySelector(".project-meta__desc");
const projectLinks = document.querySelector(".project-meta__links");
const infoLink = document.querySelector(".nav-link--info");
const homeButton = document.querySelector(".site-title__home");
const portfolioLetters = document.querySelectorAll(".site-title__portfolio .letter");
const infoLetters = document.querySelectorAll(".nav-info__word .letter");
const mediaLightbox = document.querySelector("#media-lightbox");
const mediaLightboxStage = document.querySelector(".media-lightbox__stage");
const mediaLightboxClose = document.querySelector(".media-lightbox__close");

const PROJECTS = {
  "objects-general": {
    title: "Objects for General Use ➷",
    categories: "Product, Editorial, Exhibition",
    description:
      "A collection of standardized objects presented as tools for general use. The project examines how systems of measurement, instruction, and handling shape our relationship to everyday objects.",
    note: [
      { text: "This collection is a part of a larger body of work, my thesis " },
      { text: "In Plain Sight", italic: true },
      { text: ", which can be viewed " },
      { text: "here", projectId: "plain-sight" },
      { text: "." },
    ],
    media: [
      { type: "image", src: "thumbnails/Objects_General_1.jpg", alt: "Objects for General Use" },
      { type: "video", src: "thumbnails/objects_4.mov" },
      { type: "image", src: "thumbnails/objects_7.png", alt: "Objects for General Use" },
      { type: "image", src: "thumbnails/Objects_3.jpg", alt: "Objects for General Use" },
      { type: "image", src: "thumbnails/Objects_6.jpg", alt: "Objects for General Use" },
      { type: "image", src: "thumbnails/objects_5.jpg", alt: "Objects for General Use" },
      { type: "image", src: "thumbnails/Objects_2.jpg", alt: "Objects for General Use" },


    ],
  },
  commencement: {
    title: "RISD Commencement ☞ ",
    categories: "Motion, Identity, Editorial",
    description:
      "Inspired by the gestures of overlap and shared making. Threads, hands, and objects weave together RISD’s cross-disciplinary spirit and celebrate the craft that connects us all. Designed with Li Huang and Minah Kim in collaboration with RISD Marcom team. Special thanks to Alexis Ghansah for lending us her hands!",
    media: [
      { type: "image", src: "thumbnails/Commencement_1.jpg" },
      { type: "video", src: "thumbnails/commencement_2.mp4" },
      { type: "video", src: "thumbnails/Commencement_6.mp4" },
      { type: "image", src: "thumbnails/commencement_10.jpg" },
      { type: "image", src: "thumbnails/Commencement_7.png" },
      { type: "image", src: "thumbnails/commencement_8.jpg" },
      { type: "image", src: "thumbnails/commencement_4.png", alt: "Commencement" },
      { type: "image", src: "thumbnails/Commencement_3.png", alt: "Commencement" },
      { type: "image", src: "thumbnails/commencement_11.jpg" },
      { type: "image", src: "thumbnails/commencement_9.jpg" },
      { type: "video", src: "thumbnails/Commencement_5.mp4" },

      
    ],
  },
  "lg-reactions": {
    title: "Lady Gaga’s MAYHEM BALL 🂠",
    categories: "Editorial, Campaign",
    description:
      "During my internship at Yung Studio, I worked across UI/UX, motion, stage design, and front-end development for Lady Gaga’s MAYHEM BALL. I helped shape the hand-drawn identity, interactive stage experience, and LADYGAGA.com takeovers, translating the world of MAYHEM into digital experiences tied to lyrics and merch.",
    media: [
      { type: "image", src: "thumbnails/LG_11.webp", alt: "LG Reactions" },
      { type: "video", src: "thumbnails/LG_12.mp4", alt: "LG Reactions" },
      { type: "image", src: "thumbnails/LG_16.webp", alt: "LG Reactions" },
      { type: "video", src: "thumbnails/lg_19.mp4" },
      { type: "image", src: "thumbnails/LG_Reactions.jpg", alt: "LG Reactions" },
      { type: "image", src: "thumbnails/LG_3.png", alt: "LG Reactions" },
      { type: "video", src: "thumbnails/LG_10.mp4", alt: "LG Reactions" },
      { type: "image", src: "thumbnails/LG_15.png", alt: "LG Reactions" },
      { type: "video", src: "thumbnails/LG_5.mp4" },
      { type: "video", src: "thumbnails/LG_8.mp4" },
      { type: "image", src: "thumbnails/LG_7.webp", alt: "LG Reactions" },
      { type: "image", src: "thumbnails/lg_18.png", alt: "LG Reactions" },
      { type: "image", src: "thumbnails/LG_15.jpeg", alt: "LG Reactions" },


    ],
  },
  "plain-sight": {
    title: "In Plain Sight ⌕",
    categories: "Identity, Editorial, Motion, Product",
    description:
      "My thesis explores the visual systems we inherit and rarely question, from alphabets and interfaces to everyday tools of measurement. Through experiments across physical and digital forms, I investigate how familiar structures shape our understanding of the world, and what becomes possible when their underlying logic is reconsidered.",
    note: [
      { text: "Selected objects in this collection also appear in my other project, " },
      { text: "Objects of General Use", italic: true },
      { text: ", which can be viewed " },
      { text: "here", projectId: "objects-general" },
      { text: "." },
    ],
    media: [
      { type: "image", src: "thumbnails/ips_4.png", alt: "ips" },
      { type: "image", src: "thumbnails/ips_1.png", alt: "ips" },
      { type: "image", src: "thumbnails/IPS_7.png", alt: "ips" },
      { type: "video", src: "thumbnails/ips_8.mp4", alt: "ips" },
      { type: "image", src: "thumbnails/ips_9.jpg", alt: "ips" },
      { type: "image", src: "thumbnails/ips_15.png", alt: "ips" },
      { type: "image", src: "thumbnails/IPS_16.jpg", alt: "ips" },
      { type: "image", src: "thumbnails/IPS_2.jpg", alt: "ips" },
      { type: "image", src: "thumbnails/ips_10.jpg", alt: "ips" },
      { type: "image", src: "thumbnails/ips_11.png", alt: "ips" },
      { type: "image", src: "thumbnails/ips_13.jpg", alt: "ips" },
      { type: "video", src: "thumbnails/1_Spiral_Browser_copy.mp4", alt: "ips" },
      { type: "image", src: "thumbnails/IPS_12.png", alt: "ips" },
      { type: "image", src: "thumbnails/IPS_14.jpg", alt: "ips" },







    ],
  },
  tmi: {
    title: "Too Much Information ⏱︎",
    categories: "Identity, Publication, Motion, Web, Merch",
    description: `Too Much Information (TMI) is an intergenerational event series centered on shared learning. Daniel Lucas and I have designed its visual identity since the beginning, most recently extending it across the program, print materials, merchandise, and website for its third iteration on ritual and the magic of trusting simple things.`,
    links: [
      {
        before: "Visit TMI: ",
        href: "https://toomuchinformation.info/",
        text: "toomuchinformation.info",
      },
      {
        before: "Learn more about programming: ",
        href: "https://problemlibrary.org/",
        text: "problemlibrary.org",
      },
    ],
    media: [
      { type: "image", src: "thumbnails/TMI_5.jpg", alt: "TMI" },
      { type: "image", src: "thumbnails/TMI_6.jpg", alt: "TMI" },
      { type: "image", src: "thumbnails/TMI_11.png", alt: "TMI" },
      { type: "video", src: "thumbnails/TMI_9.mp4", alt: "TMI" },
      { type: "image", src: "thumbnails/TMI_17.png", alt: "TMI" },
      { type: "image", src: "thumbnails/TMI_4.png", alt: "TMI" },
      { type: "image", src: "thumbnails/tmi_7.png", alt: "TMI" },
      { type: "video", src: "thumbnails/tmi_16.mp4", alt: "TMI" },
      { type: "image", src: "thumbnails/tmi_13.jpg", alt: "TMI" },
      { type: "image", src: "thumbnails/TMI_8.png", alt: "TMI" },
      { type: "image", src: "thumbnails/tmi_12.jpg", alt: "TMI" },


    ],
  },
  castle: {
    title: "Castle",
    categories: "Identity, logomark",
    description: `Castle curates furniture, art, and objects that bring character unexpected delight to the home. Its identity centers on a bespoke typeface inspired by Irish letterforms, balancing tradition with a contemporary sensibility. Photography by Danica Taylor.

Visit 238 King Street, San Francisco, or text (415) 797-4006 for sales and appointments.`,
    media: [
      { type: "image", src: "thumbnails/Castle_1.png", alt: "Castle" },
      { type: "image", src: "thumbnails/castle_8.jpg", alt: "Castle" },
      { type: "image", src: "thumbnails/castle_9.jpg", alt: "Castle" },
      { type: "image", src: "thumbnails/castle_2.png", alt: "Castle" },
      { type: "video", src: "thumbnails/castle_10.mp4" },
      { type: "image", src: "thumbnails/castle_12.jpg" },

      { type: "image", src: "thumbnails/castle_4.png" },


    ],
  },
  "risd-yearbook-2026": {
    title: "RISD Yearbook 2026 ⛰︎",
    categories: "Editorial, Publication, Identity",
    description: "Built around the idea of a companion for wandering, the yearbook follows graduating students as they move beyond RISD and into what comes next. I helped develop its creative identity and direction, shaping how the theme came to life through the book’s imagery, editorial approach, and photography.",
    links: [
      {
        before: "Designed with the ",
        href: "https://www.risdguild.com/",
        text: "RISD Design Guild",
      },
    ],
    media: [
      { type: "video", src: "thumbnails/YB_2.mp4", alt: "RISD Yearbook 2026" },
      { type: "image", src: "thumbnails/YB_12.jpg", alt: "RISD Yearbook 2026" },
      { type: "image", src: "thumbnails/YB_13.jpg", alt: "RISD Yearbook 2026" },
      { type: "image", src: "thumbnails/YB_5.jpg", alt: "RISD Yearbook 2026" },
      { type: "image", src: "thumbnails/YB_10.png", alt: "RISD Yearbook 2026" },
      { type: "image", src: "thumbnails/YB_6.jpg", alt: "RISD Yearbook 2026" },
      { type: "image", src: "thumbnails/YB_1.jpg", alt: "RISD Yearbook 2026" },
      { type: "image", src: "thumbnails/YB_3.jpg", alt: "RISD Yearbook 2026" },
      { type: "image", src: "thumbnails/YB_4.jpg", alt: "RISD Yearbook 2026" },
    ],
  },
  sfmoma: {
    title: "SFMOMA 𖡎",
    categories: "Identity, Editorial, Exhibition",
    description: "During my time at SFMOMA’s Design Studio, I worked on a range of projects across the museum, from exhibition signage and large-scale wall graphics to printed and digital materials. I was involved in both design and production, working with existing visual identities and adapting them to different spaces and formats, from initial layouts through final production files.",
    live: true,
    credits: [
      {
        text: "Gift Membership Campaign: Design by Annika Pyo, Art Direction by Annika Pyo, Amy Yu Gray, and Nadine Macapagal, Photography by Andria Lo",
      },
    ],
    media: [
      { type: "image", src: "thumbnails/sfmoma_14.png", alt: "SFMOMA" },
      { type: "image", src: "thumbnails/sfmoma_5.jpg", alt: "SFMOMA" },
      { type: "image", src: "thumbnails/sfmoma_2.png", alt: "SFMOMA" },
      { type: "image", src: "thumbnails/sfmoma_1.jpg", alt: "SFMOMA" },
      { type: "image", src: "thumbnails/sfmoma_4.jpg", alt: "SFMOMA" },
      { type: "image", src: "thumbnails/SFMOMA_7.jpg", alt: "SFMOMA" },
      { type: "image", src: "thumbnails/sfmoma_9.jpg", alt: "SFMOMA" },
      { type: "image", src: "thumbnails/sfmoma_9.png", alt: "SFMOMA" },
      { type: "video", src: "thumbnails/SFMOMA_AD.mp4", alt: "SFMOMA" },
      { type: "image", src: "thumbnails/SFMOMA_16.png", alt: "SFMOMA" },
      { type: "image", src: "thumbnails/SFMOMA_15.png", alt: "SFMOMA" },
      { type: "image", src: "thumbnails/sfmoma_11.jpg", alt: "SFMOMA" },
      { type: "image", src: "thumbnails/sfmoma_12.png", alt: "SFMOMA" },


    ],
  },
  "volume-1": {
    title: "Volume 1",
    categories: "Editorial, Publication",
    description:
      "v.1 is a student-led publication at the Rhode Island School of Design that brings together ideas and perspectives from across the RISD community. As Creative Director and designer, I worked on shaping the magazine’s visual identity and bringing each issue to life through its design and production, along with its accompanying digital materials.",
    links: [
      {
        before: "Visit ",
        href: "https://volume-1.org/",
        text: "volume-1.org",
      },
    ],
    media: [
      { type: "image", src: "thumbnails/v1_1-01.png", alt: "Volume 1" },
      { type: "image", src: "thumbnails/v1_1-02.png", alt: "Volume 1" },
      { type: "image", src: "thumbnails/v1_11.png", alt: "Volume 1" },
      { type: "image", src: "thumbnails/v1_4.png", alt: "Volume 1" },
      { type: "image", src: "thumbnails/v1_3.png", alt: "Volume 1" },
      { type: "image", src: "thumbnails/v1_5.png", alt: "Volume 1" },
      { type: "image", src: "thumbnails/v1_6.png", alt: "Volume 1" },
      { type: "image", src: "thumbnails/v1_10.png", alt: "Volume 1" },
      { type: "image", src: "thumbnails/v1_7.png", alt: "Volume 1" },
      { type: "image", src: "thumbnails/v1_12.png", alt: "Volume 1" },
      { type: "image", src: "thumbnails/v1_8.png", alt: "Volume 1" },
    ],
  },
};

const PORTFOLIO_STEP = { x: 0.44, y: 0.4 };
const SCROLL_RANGE_RATIO = 0.7;
const INFO_ANIM_MS = 900;

// Whole-page smooth scroll ease: lower = floatier, higher = snappier (try 0.04–0.15)
const SMOOTH_SCROLL_EASE = 0.5;
// Project gallery: how strongly vertical trackpad scroll maps to horizontal movement
const PROJECT_GALLERY_SCROLL_SPEED = 2.4;

const motionEnabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let isInfoMode = false;
let isProjectMode = false;
let currentProjectId = null;
let isAnimating = false;
let animFrame = null;
let decorativeAmount = 0;

let scrollTarget = window.scrollY;
let scrollCurrent = window.scrollY;
let smoothScrollRaf = null;
let ignoreNativeScroll = false;
let hasPushedOverlayState = false;

function isOverlayMode() {
  return isInfoMode || isProjectMode;
}

function getRouteFromHash() {
  const hash = window.location.hash;

  if (hash === "#information") {
    return { view: "info" };
  }

  const projectMatch = hash.match(/^#project\/(.+)$/);
  if (projectMatch && PROJECTS[projectMatch[1]]) {
    return { view: "project", projectId: projectMatch[1] };
  }

  return { view: "home" };
}

function historyBackOrHome() {
  if (hasPushedOverlayState) {
    hasPushedOverlayState = false;
    history.back();
    return;
  }

  history.replaceState({ view: "home" }, "", window.location.pathname + window.location.search);
  syncFromHash();
}

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function getMaxScroll() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

function setScrollPosition(y, instant = false) {
  const next = clamp(y, 0, getMaxScroll());
  scrollTarget = next;
  if (instant || !motionEnabled) {
    scrollCurrent = next;
    ignoreNativeScroll = true;
    window.scrollTo(0, next);
    ignoreNativeScroll = false;
  }
}

function tickSmoothScroll() {
  smoothScrollRaf = null;

  if (!motionEnabled || isOverlayMode()) {
    scrollCurrent = window.scrollY;
    scrollTarget = scrollCurrent;
    return;
  }

  const max = getMaxScroll();
  scrollTarget = clamp(scrollTarget, 0, max);
  scrollCurrent = lerp(scrollCurrent, scrollTarget, SMOOTH_SCROLL_EASE);

  if (Math.abs(scrollTarget - scrollCurrent) < 0.15) {
    scrollCurrent = scrollTarget;
  }

  ignoreNativeScroll = true;
  window.scrollTo(0, scrollCurrent);
  ignoreNativeScroll = false;

  updateScrollTypography();

  if (scrollCurrent !== scrollTarget) {
    smoothScrollRaf = requestAnimationFrame(tickSmoothScroll);
  }
}

function requestSmoothScrollTick() {
  if (!motionEnabled || isOverlayMode() || smoothScrollRaf) return;
  smoothScrollRaf = requestAnimationFrame(tickSmoothScroll);
}

function onWheelSmoothScroll(event) {
  if (isProjectMode && projectGallery) {
    event.preventDefault();
    const dominant =
      Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    projectGallery.scrollLeft += dominant * PROJECT_GALLERY_SCROLL_SPEED;
  }
}

if (true) {
  window.addEventListener("wheel", onWheelSmoothScroll, { passive: false });
}

function getScrollProgress() {
  const range = Math.max(window.innerHeight * SCROLL_RANGE_RATIO, 1);
  return clamp(window.scrollY / range, 0, 1);
}

function getArcOffset(index, total) {
  const mid = (total - 1) / 2;
  const u = mid === 0 ? 0 : (index - mid) / mid;
  const radius = clamp(window.innerWidth * 0.028, 18, 32);

  return {
    x: u * radius * 0.42,
    y: -(1 - u * u) * radius * 0.62,
  };
}

function getSafeScale(maxOffsetX, maxOffsetY) {
  const scaleX = maxOffsetX > 0 ? clamp((window.innerWidth * 0.1) / maxOffsetX, 0.55, 1) : 1;
  const scaleY = maxOffsetY > 0 ? clamp((window.innerHeight * 0.05) / maxOffsetY, 0.55, 1) : 1;
  return Math.min(scaleX, scaleY);
}

function applyTypography(amount) {
  const portfolioScale = getSafeScale(
    (portfolioLetters.length - 1) * PORTFOLIO_STEP.x * 16,
    (portfolioLetters.length - 1) * PORTFOLIO_STEP.y * 16
  );

  portfolioLetters.forEach((letter, index) => {
    const x = index * PORTFOLIO_STEP.x * amount * portfolioScale;
    const y = index * PORTFOLIO_STEP.y * amount * portfolioScale;
    letter.style.transform = `translate(${x}em, ${y}em)`;
  });

  let maxInfoX = 0;
  let maxInfoUp = 0;

  infoLetters.forEach((_, index) => {
    const offset = getArcOffset(index, infoLetters.length);
    maxInfoX = Math.max(maxInfoX, Math.abs(offset.x));
    maxInfoUp = Math.max(maxInfoUp, Math.abs(offset.y));
  });

  const infoScale = getSafeScale(maxInfoX, maxInfoUp);

  infoLetters.forEach((letter, index) => {
    const offset = getArcOffset(index, infoLetters.length);
    const x = offset.x * amount * infoScale;
    const y = offset.y * amount * infoScale;
    letter.style.transform = `translate(${x}px, ${y}px)`;
  });
}

function updateScrollTypography() {
  if (!motionEnabled || isOverlayMode() || isAnimating) return;
  decorativeAmount = easeInOutSine(getScrollProgress());
  applyTypography(decorativeAmount);
}

function animateDecorative(toValue) {
  return new Promise((resolve) => {
    if (!motionEnabled) {
      decorativeAmount = toValue;
      applyTypography(decorativeAmount);
      resolve();
      return;
    }

    if (animFrame) cancelAnimationFrame(animFrame);

    const from = decorativeAmount;
    const start = performance.now();
    isAnimating = true;

    function tick(now) {
      const t = clamp((now - start) / INFO_ANIM_MS, 0, 1);
      decorativeAmount = lerp(from, toValue, easeInOutSine(t));
      applyTypography(decorativeAmount);

      if (t < 1) {
        animFrame = requestAnimationFrame(tick);
        return;
      }

      animFrame = null;
      decorativeAmount = toValue;
      applyTypography(decorativeAmount);
      isAnimating = false;
      resolve();
    }

    animFrame = requestAnimationFrame(tick);
  });
}

function configureAutoplayVideo(video) {
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.autoplay = true;
  video.controls = false;
  video.disablePictureInPicture = true;
  video.setAttribute("muted", "true");
  video.setAttribute("playsinline", "true");
  video.setAttribute("webkit-playsinline", "true");
  video.setAttribute("loop", "");
  video.setAttribute("autoplay", "");
  video.setAttribute("x-webkit-airplay", "deny");
  video.removeAttribute("controls");

  const tryPlay = () => {
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  };

  if (video.readyState >= 2) {
    tryPlay();
  } else {
    video.addEventListener("loadeddata", tryPlay, { once: true });
    video.addEventListener("canplay", tryPlay, { once: true });
  }

  observeAutoplayVideo(video);
}

function playAllVideos() {
  document.querySelectorAll("video").forEach((video) => {
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  });
}

let videosUnlocked = false;

function unlockVideosOnGesture() {
  if (videosUnlocked) return;
  videosUnlocked = true;
  playAllVideos();
}

document.addEventListener("touchstart", unlockVideosOnGesture, { once: true, passive: true });
document.addEventListener("click", unlockVideosOnGesture, { once: true });

const videoObserver =
  typeof IntersectionObserver !== "undefined"
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const video = entry.target;
            video.muted = true;
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === "function") {
              playPromise.catch(() => {});
            }
          });
        },
        { threshold: 0.2 }
      )
    : null;

function observeAutoplayVideo(video) {
  if (!videoObserver || video.dataset.autoplayObserved === "true") return;
  video.dataset.autoplayObserved = "true";
  videoObserver.observe(video);
}

function appendProjectNoteSegments(container, segments) {
  segments.forEach((segment) => {
    let node;
    if (segment.projectId) {
      node = document.createElement("a");
      node.href = `#project/${segment.projectId}`;
      node.textContent = segment.text;
      node.addEventListener("click", (event) => {
        event.preventDefault();
        openProject(segment.projectId);
      });
    } else {
      node = document.createTextNode(segment.text);
    }

    if (segment.italic) {
      const em = document.createElement("em");
      if (segment.projectId) {
        em.appendChild(node);
        container.appendChild(em);
      } else {
        em.textContent = segment.text;
        container.appendChild(em);
      }
      return;
    }

    container.appendChild(node);
  });
}

function renderProjectCredits(project) {
  if (!project.credits || !project.credits.length) return;

  const wrap = document.createElement("div");
  wrap.className = "project-credits";

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "project-credits__toggle";
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "Credits↓";

  const body = document.createElement("div");
  body.className = "project-credits__body";
  body.hidden = true;

  project.credits.forEach((credit) => {
    const row = document.createElement("p");
    row.className = "project-credits__text";
    row.textContent =
      credit.text ||
      [credit.title, ...(credit.lines || [])].filter(Boolean).join(". ");
    body.appendChild(row);
  });

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    const next = !open;
    toggle.setAttribute("aria-expanded", String(next));
    toggle.textContent = next ? "Credits↑" : "Credits↓";
    if (next) {
      body.hidden = false;
      requestAnimationFrame(() => body.classList.add("is-open"));
    } else {
      body.classList.remove("is-open");
      window.setTimeout(() => {
        if (toggle.getAttribute("aria-expanded") !== "true") body.hidden = true;
      }, 700);
    }
  });

  wrap.appendChild(toggle);
  wrap.appendChild(body);
  projectLinks.appendChild(wrap);
}

function renderProjectLinks(project) {
  if (!projectLinks) return;

  projectLinks.innerHTML = "";

  const hasCredit = Boolean(project.credit);
  const hasLinks = Boolean(project.links && project.links.length);
  const hasNote = Boolean(project.note && project.note.length);
  const hasCredits = Boolean(project.credits && project.credits.length);

  if (!hasCredit && !hasLinks && !hasNote && !hasCredits) {
    projectLinks.hidden = true;
    return;
  }

  if (hasCredit) {
    projectLinks.appendChild(document.createTextNode(project.credit));
  }

  if (hasLinks) {
    project.links.forEach((link, index) => {
      if (hasCredit || index > 0) projectLinks.appendChild(document.createElement("br"));
      if (link.before) projectLinks.appendChild(document.createTextNode(link.before));

      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.textContent = link.text || link.href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      projectLinks.appendChild(anchor);
    });
  }

  if (hasNote) {
    if (hasCredit || hasLinks) projectLinks.appendChild(document.createElement("br"));
    appendProjectNoteSegments(projectLinks, project.note);
  }

  if (hasCredits) {
    if (hasCredit || hasLinks || hasNote) projectLinks.appendChild(document.createElement("br"));
    renderProjectCredits(project);
  }

  projectLinks.hidden = false;
}

function closeMediaLightbox() {
  if (!mediaLightbox || mediaLightbox.hidden) return;

  mediaLightbox.classList.remove("is-open");
  mediaLightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-lightbox");

  window.setTimeout(() => {
    if (mediaLightbox.classList.contains("is-open")) return;
    mediaLightbox.hidden = true;
    if (mediaLightboxStage) mediaLightboxStage.innerHTML = "";
  }, 700);
}

function openMediaLightbox(sourceEl) {
  if (!mediaLightbox || !mediaLightboxStage || !sourceEl) return;

  mediaLightboxStage.innerHTML = "";

  let viewer;
  if (sourceEl.tagName === "VIDEO") {
    viewer = document.createElement("video");
    viewer.src = sourceEl.currentSrc || sourceEl.src;
    configureAutoplayVideo(viewer);
  } else {
    viewer = document.createElement("img");
    viewer.src = sourceEl.currentSrc || sourceEl.src;
    viewer.alt = sourceEl.alt || "";
  }

  mediaLightboxStage.appendChild(viewer);
  enableMediaFade(viewer);
  mediaLightbox.hidden = false;
  mediaLightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-lightbox");
  requestAnimationFrame(() => mediaLightbox.classList.add("is-open"));
}

function bindGalleryZoom(wrap, mediaEl) {
  let pointerStart = null;

  wrap.addEventListener("pointerdown", (event) => {
    if (event.button != null && event.button !== 0) return;
    pointerStart = { x: event.clientX, y: event.clientY };
  });

  wrap.addEventListener("pointerup", (event) => {
    if (!pointerStart) return;
    const dx = Math.abs(event.clientX - pointerStart.x);
    const dy = Math.abs(event.clientY - pointerStart.y);
    pointerStart = null;
    if (dx > 10 || dy > 10) return;
    openMediaLightbox(mediaEl);
  });

  wrap.addEventListener("pointercancel", () => {
    pointerStart = null;
  });
}

function waitForMedia(el) {
  if (el.tagName === "IMG") {
    if (el.complete && el.naturalWidth > 0) return Promise.resolve();
    return new Promise((resolve) => {
      el.addEventListener("load", resolve, { once: true });
      el.addEventListener("error", resolve, { once: true });
    });
  }

  if (el.tagName === "VIDEO") {
    if (el.readyState >= 2) return Promise.resolve();
    return new Promise((resolve) => {
      el.addEventListener("loadeddata", resolve, { once: true });
      el.addEventListener("error", resolve, { once: true });
    });
  }

  return Promise.resolve();
}

function enableMediaFade(el) {
  if (!el) return Promise.resolve();
  if (el.dataset.mediaFade === "1") {
    return el.classList.contains("is-loaded") ? Promise.resolve() : waitForMedia(el);
  }
  el.dataset.mediaFade = "1";
  el.classList.add("media-fade");

  const markLoaded = () => {
    el.classList.add("is-loaded");
  };

  const finish = async () => {
    try {
      if (el.tagName === "IMG" && typeof el.decode === "function" && el.naturalWidth > 0) {
        await el.decode();
      }
    } catch (_) {
      /* decode can reject for broken/cached edge cases */
    }
    markLoaded();
  };

  if (el.tagName === "IMG") {
    if (el.complete && el.naturalWidth > 0) return finish();
    return new Promise((resolve) => {
      const done = () => finish().finally(resolve);
      el.addEventListener("load", done, { once: true });
      el.addEventListener(
        "error",
        () => {
          markLoaded();
          resolve();
        },
        { once: true }
      );
    });
  }

  if (el.tagName === "VIDEO") {
    return waitForMedia(el).then(markLoaded);
  }

  markLoaded();
  return Promise.resolve();
}

function renderProjectMedia(project, projectId) {
  if (!projectGallery) return;

  const loadId = projectId || currentProjectId;
  projectGallery.classList.add("is-loading");
  projectGallery.innerHTML = "";

  const mediaElements = [];
  const items = getProjectMediaList(project);

  items.forEach((item, index) => {
    const wrap = document.createElement("div");
    wrap.className = "project-gallery__item";

    if (item.type === "video") {
      const video = document.createElement("video");
      video.preload = index === 0 ? "auto" : "metadata";
      configureAutoplayVideo(video);
      video.src = item.src;
      wrap.appendChild(video);
      bindGalleryZoom(wrap, video);
      enableMediaFade(video);
      mediaElements.push(video);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || project.title;
      img.loading = index === 0 ? "eager" : "lazy";
      if (index === 0) img.fetchPriority = "high";
      wrap.appendChild(img);
      bindGalleryZoom(wrap, img);
      enableMediaFade(img);
      mediaElements.push(img);
    }

    projectGallery.appendChild(wrap);
  });

  projectGallery.scrollLeft = 0;

  const reveal = () => {
    if (currentProjectId !== loadId || !isProjectMode) return;
    projectGallery.classList.remove("is-loading");
    mediaElements.forEach((el) => {
      if (el.tagName === "VIDEO") configureAutoplayVideo(el);
    });
  };

  // Show gallery once the first item is ready; later items fade in as they lazy-load
  Promise.race([
    mediaElements[0] ? waitForMedia(mediaElements[0]) : Promise.resolve(),
    new Promise((resolve) => setTimeout(resolve, 10000)),
  ]).then(reveal);
}

function openProject(projectId, { fromHistory = false } = {}) {
  const project = PROJECTS[projectId];
  if (!project || !projectPanel || project.live === false) return;

  if (isInfoMode) {
    isInfoMode = false;
    document.body.classList.remove("is-info");
    document.documentElement.classList.remove("is-info");
    if (infoPanel) infoPanel.setAttribute("aria-hidden", "true");
    if (infoLink) {
      infoLink.classList.remove("is-active");
      infoLink.removeAttribute("aria-current");
    }
  }

  currentProjectId = projectId;
  isProjectMode = true;
  document.body.classList.add("is-project");
  document.documentElement.classList.add("is-project");
  projectPanel.setAttribute("aria-hidden", "false");

  if (projectTitle) projectTitle.textContent = project.title;
  if (projectCategories) {
    // Prefer homepage card tags so project pages stay in sync with the index
    const cardTags = document
      .querySelector(`.project-card[data-project="${projectId}"] .card-subtitle`)
      ?.textContent?.replace(/\s+/g, " ")
      .trim();
    projectCategories.textContent = cardTags || project.categories || "";
  }
  if (projectDesc) projectDesc.textContent = project.description;
  renderProjectLinks(project);
  renderProjectMedia(project, projectId);

  document.title = `${project.title} — Nadine Macapagal's Portfolio`;

  const nextHash = `#project/${projectId}`;
  if (!fromHistory && window.location.hash !== nextHash) {
    history.pushState({ view: "project", projectId }, "", nextHash);
    hasPushedOverlayState = true;
  }

  setScrollPosition(0, true);
  animateDecorative(1);
}

function closeProject({ fromHistory = false } = {}) {
  if (!isProjectMode) return;

  if (!fromHistory && window.location.hash.startsWith("#project/")) {
    historyBackOrHome();
    return;
  }

  closeMediaLightbox();

  isProjectMode = false;
  currentProjectId = null;
  document.body.classList.remove("is-project");
  document.documentElement.classList.remove("is-project");
  if (projectPanel) projectPanel.setAttribute("aria-hidden", "true");
  if (projectGallery) {
    projectGallery.innerHTML = "";
    projectGallery.classList.remove("is-loading");
  }
  if (projectLinks) {
    projectLinks.innerHTML = "";
    projectLinks.hidden = true;
  }

  document.title = "Nadine Macapagal's Portfolio";
  setScrollPosition(0, true);
  animateDecorative(0);
}

async function setInfoMode(next, { fromHistory = false } = {}) {
  if (next === isInfoMode || isAnimating) return;

  if (next && isProjectMode) {
    closeProject({ fromHistory: true });
  }

  if (!fromHistory) {
    if (next && window.location.hash !== "#information") {
      history.pushState({ view: "info" }, "", "#information");
      hasPushedOverlayState = true;
    } else if (!next && window.location.hash === "#information") {
      historyBackOrHome();
      return;
    }
  }

  isInfoMode = next;
  document.body.classList.toggle("is-info", isInfoMode);
  document.documentElement.classList.toggle("is-info", isInfoMode);
  document.title = isInfoMode
    ? "Information — Nadine Macapagal's Portfolio"
    : "Nadine Macapagal's Portfolio";

  if (infoPanel) {
    infoPanel.setAttribute("aria-hidden", String(!isInfoMode));
  }

  if (infoLink) {
    infoLink.classList.toggle("is-active", isInfoMode);
    if (isInfoMode) {
      infoLink.setAttribute("aria-current", "page");
    } else {
      infoLink.removeAttribute("aria-current");
    }
  }

  if (isInfoMode) {
    const current = decorativeAmount;
    setScrollPosition(0, true);
    decorativeAmount = current;
    applyTypography(decorativeAmount);
    await animateDecorative(1);
  } else {
    setScrollPosition(0, true);
    await animateDecorative(0);
  }
}

function setViewMode(isSingle) {
  if (!grid || !gridBtn || !singleBtn) return;

  grid.classList.toggle("is-single", isSingle);
  gridBtn.classList.toggle("is-active", !isSingle);
  singleBtn.classList.toggle("is-active", isSingle);
  gridBtn.setAttribute("aria-pressed", String(!isSingle));
  singleBtn.setAttribute("aria-pressed", String(isSingle));
  syncCardSlideshows(isSingle);
  updateFilterLayout();
}

function firstSentence(text) {
  if (!text) return "";
  const cleaned = String(text).replace(/\s+/g, " ").trim();
  const match = cleaned.match(/^.*?[.!?](?=\s|$)/);
  return match ? match[0] : cleaned;
}

function populateCardExcerpts() {
  document.querySelectorAll(".project-card[data-project]").forEach((card) => {
    const projectId = card.dataset.project;
    const project = PROJECTS[projectId];
    const hit = card.querySelector(".project-card__hit");
    const title = card.querySelector(".card-title");
    if (!project || !hit || !title) return;

    let excerpt = card.querySelector(".card-excerpt");
    if (!excerpt) {
      excerpt = document.createElement("p");
      excerpt.className = "card-excerpt";
      title.insertAdjacentElement("afterend", excerpt);
    }
    excerpt.textContent = firstSentence(project.description);
  });
}

function getProjectMediaList(project) {
  const media = project && project.media;
  if (Array.isArray(media)) return media.filter((item) => item && item.src);
  if (media && typeof media === "object" && media.src) return [media];
  return [];
}

function getSlideshowMedia(card, project) {
  const media = getProjectMediaList(project).map((item) => ({
    type: item.type,
    src: item.src,
    alt: item.alt || project.title,
  }));

  const coverEl = card.querySelector(".card-image img, .card-image video");
  if (!coverEl) return media;

  const coverSrc = coverEl.getAttribute("src");
  const existingIndex = media.findIndex((item) => item.src === coverSrc);
  if (existingIndex > 0) {
    media.unshift(media.splice(existingIndex, 1)[0]);
  } else if (existingIndex < 0) {
    media.unshift({
      type: coverEl.tagName === "VIDEO" ? "video" : "image",
      src: coverSrc,
      alt: coverEl.alt || project.title,
    });
  }

  return media;
}

function renderCardSlide(card, { animate = false } = {}) {
  const image = card.querySelector(".card-image");
  const media = card._slideshowMedia;
  const index = card._slideshowIndex || 0;
  if (!image || !media || !media.length) return;

  const applySlide = () => {
    const item = media[index];
    image.innerHTML = "";

    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.preload = "metadata";
      configureAutoplayVideo(video);
      image.appendChild(video);
      enableMediaFade(video);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || "";
      img.loading = "eager";
      image.appendChild(img);
      enableMediaFade(img);
    }

    const prev = card.querySelector(".card-slideshow__prev");
    const next = card.querySelector(".card-slideshow__next");
    const canSlide = media.length > 1;
    if (prev) prev.hidden = !canSlide;
    if (next) next.hidden = !canSlide;
  };

  if (!animate || !motionEnabled) {
    applySlide();
    image.classList.remove("is-fading");
    return;
  }

  if (card._slideshowAnimating) return;
  card._slideshowAnimating = true;
  image.classList.add("is-fading");

  window.setTimeout(() => {
    applySlide();
    requestAnimationFrame(() => {
      image.classList.remove("is-fading");
      card._slideshowAnimating = false;
    });
  }, 180);
}

function stepCardSlide(card, direction) {
  const media = card._slideshowMedia;
  if (!media || media.length < 2 || card._slideshowAnimating) return;
  const len = media.length;
  card._slideshowIndex = (card._slideshowIndex + direction + len) % len;
  renderCardSlide(card, { animate: true });
}

function initCardSlideshows() {
  document.querySelectorAll(".project-card[data-project]").forEach((card) => {
    const projectId = card.dataset.project;
    const project = PROJECTS[projectId];
    const hit = card.querySelector(".project-card__hit");
    const image = card.querySelector(".card-image");
    if (!project || !hit || !image || card.querySelector(".card-slideshow")) return;
    if (card.classList.contains("project-card--disabled") || project.live === false) return;

    const media = getSlideshowMedia(card, project);
    if (!media.length) return;

    card._slideshowMedia = media;
    card._slideshowIndex = 0;

    const slideshow = document.createElement("div");
    slideshow.className = "card-slideshow";

    hit.parentNode.insertBefore(slideshow, hit);
    slideshow.appendChild(image);

    const prev = document.createElement("button");
    prev.type = "button";
    prev.className = "card-slideshow__prev";
    prev.setAttribute("aria-label", "Previous image");

    const next = document.createElement("button");
    next.type = "button";
    next.className = "card-slideshow__next";
    next.setAttribute("aria-label", "Next image");

    prev.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      stepCardSlide(card, -1);
    });

    next.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      stepCardSlide(card, 1);
    });

    slideshow.appendChild(prev);
    slideshow.appendChild(next);

    if (!card.classList.contains("project-card--disabled") && !hit.disabled) {
      slideshow.addEventListener("click", (event) => {
        if (event.target.closest(".card-slideshow__prev, .card-slideshow__next")) return;
        openProject(projectId);
      });
    }

    renderCardSlide(card);
  });
}

function syncCardSlideshows(isSingle) {
  document.querySelectorAll(".project-card[data-project]").forEach((card) => {
    if (!card._slideshowMedia) return;
    if (!isSingle) {
      card._slideshowIndex = 0;
      renderCardSlide(card);
    }
  });
}

try {
  populateCardExcerpts();
  initCardSlideshows();
} catch (error) {
  console.error(error);
}
const mobileViewQuery = window.matchMedia("(max-width: 800px)");

function syncViewModeToViewport() {
  if (!grid || !gridBtn || !singleBtn) return;
  setViewMode(mobileViewQuery.matches);
}

if (gridBtn && singleBtn && grid) {
  gridBtn.addEventListener("click", () => setViewMode(false));
  singleBtn.addEventListener("click", () => setViewMode(true));
  syncViewModeToViewport();
  if (typeof mobileViewQuery.addEventListener === "function") {
    mobileViewQuery.addEventListener("change", syncViewModeToViewport);
  } else if (typeof mobileViewQuery.addListener === "function") {
    mobileViewQuery.addListener(syncViewModeToViewport);
  }
}

function getCardCategories(card) {
  // Use the tags shown on the homepage card
  const fromCard = card.querySelector(".card-subtitle")?.textContent || "";
  return fromCard
    .split(",")
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);
}

function updateFilterLayout() {
  if (!grid) return;
  const cards = [...grid.querySelectorAll(".project-card[data-project]")];
  cards.forEach((card) => card.classList.remove("is-filter-last"));

  const visible = cards.filter((card) => !card.classList.contains("is-filtered-out"));
  if (!grid.classList.contains("is-single") && visible.length % 2 === 1) {
    visible[visible.length - 1].classList.add("is-filter-last");
  }
}

function setCategoryFilter(filter) {
  activeCategoryFilter = activeCategoryFilter === filter ? null : filter;

  if (editorialFilterBtn) {
    const on = activeCategoryFilter === "editorial";
    editorialFilterBtn.classList.toggle("is-active", on);
    editorialFilterBtn.setAttribute("aria-pressed", String(on));
  }
  if (identityFilterBtn) {
    const on = activeCategoryFilter === "identity";
    identityFilterBtn.classList.toggle("is-active", on);
    identityFilterBtn.setAttribute("aria-pressed", String(on));
  }

  document.querySelectorAll(".project-card[data-project]").forEach((card) => {
    if (!activeCategoryFilter) {
      card.classList.remove("is-filtered-out");
      return;
    }
    const match = getCardCategories(card).some(
      (tag) => tag === activeCategoryFilter || tag.startsWith(`${activeCategoryFilter} `)
    );
    card.classList.toggle("is-filtered-out", !match);
  });

  updateFilterLayout();
}

if (editorialFilterBtn && identityFilterBtn) {
  editorialFilterBtn.addEventListener("click", () => setCategoryFilter("editorial"));
  identityFilterBtn.addEventListener("click", () => setCategoryFilter("identity"));
  updateFilterLayout();
}

document.querySelectorAll(".project-card[data-project]").forEach((card) => {
  const hit = card.querySelector(".project-card__hit");
  const projectId = card.dataset.project;
  if (!hit || !projectId || card.classList.contains("project-card--disabled") || hit.disabled) {
    return;
  }
  hit.addEventListener("click", () => openProject(projectId));
});

if (infoLink) {
  infoLink.addEventListener("click", (event) => {
    if (!infoPanel) return;
    event.preventDefault();
    setInfoMode(true);
  });
}

if (homeButton) {
  homeButton.addEventListener("click", () => {
    if (isProjectMode) {
      closeProject();
      return;
    }
    if (isInfoMode) setInfoMode(false);
  });
}

if (mediaLightbox) {
  mediaLightbox.addEventListener("click", (event) => {
    if (event.target === mediaLightbox || event.target === mediaLightboxStage) {
      closeMediaLightbox();
    }
  });
}

if (mediaLightboxClose) {
  mediaLightboxClose.addEventListener("click", closeMediaLightbox);
}

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMediaLightbox();
});

function syncFromHash() {
  const route = getRouteFromHash();

  if (route.view === "info") {
    if (isProjectMode) closeProject({ fromHistory: true });
    if (!isInfoMode) setInfoMode(true, { fromHistory: true });
    return;
  }

  if (route.view === "project") {
    if (currentProjectId === route.projectId && isProjectMode) return;
    openProject(route.projectId, { fromHistory: true });
    return;
  }

  hasPushedOverlayState = false;
  if (isProjectMode) closeProject({ fromHistory: true });
  if (isInfoMode) setInfoMode(false, { fromHistory: true });
}

window.addEventListener("popstate", syncFromHash);

let ticking = false;

window.addEventListener(
  "scroll",
  () => {
    if (ignoreNativeScroll) return;

    if (!isOverlayMode()) {
      scrollTarget = window.scrollY;
      scrollCurrent = window.scrollY;
    }

    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        updateScrollTypography();
        ticking = false;
      });
    }
  },
  { passive: true }
);

window.addEventListener("resize", () => {
  scrollTarget = clamp(scrollTarget, 0, getMaxScroll());
  scrollCurrent = clamp(window.scrollY, 0, getMaxScroll());

  if (!isOverlayMode() && !isAnimating) {
    decorativeAmount = easeInOutSine(getScrollProgress());
  }
  applyTypography(decorativeAmount);
});

const initialRoute = getRouteFromHash();
history.replaceState(initialRoute, "", window.location.pathname + window.location.search + window.location.hash);

if (initialRoute.view !== "home") {
  syncFromHash();
} else {
  if (infoPanel) infoPanel.setAttribute("aria-hidden", "true");
  if (projectPanel) projectPanel.setAttribute("aria-hidden", "true");
  updateScrollTypography();
}

document.querySelectorAll("video").forEach(configureAutoplayVideo);

document.querySelectorAll(".archive-grid__item").forEach((item) => {
  const media = item.querySelector("img, video");
  if (media) bindGalleryZoom(item, media);
});

function dismissPageLoader() {
  document.body.classList.remove("is-loading");
  const loader = document.querySelector(".page-loader");
  if (!loader) return;
  loader.setAttribute("aria-busy", "false");
  window.setTimeout(() => {
    loader.hidden = true;
  }, 700);
}

function setupLazyMediaFade(selector, { criticalCount = 4, timeoutMs = 10000 } = {}) {
  const media = [...document.querySelectorAll(selector)];
  if (!media.length) {
    dismissPageLoader();
    return;
  }

  media.forEach((el, index) => {
    const isCritical = index < criticalCount;
    if (el.tagName === "IMG") {
      el.loading = isCritical ? "eager" : "lazy";
      if (index < 2) el.fetchPriority = "high";
    } else if (el.tagName === "VIDEO" && !isCritical) {
      el.preload = "metadata";
    }
    enableMediaFade(el);
  });

  Promise.race([
    Promise.all(media.slice(0, criticalCount).map(waitForMedia)),
    new Promise((resolve) => setTimeout(resolve, timeoutMs)),
  ]).then(dismissPageLoader);
}

if (document.querySelector(".project-grid")) {
  setupLazyMediaFade(
    ".project-grid .card-image img, .project-grid .card-image video",
    { criticalCount: 4 }
  );
} else if (document.querySelector(".archive-grid")) {
  setupLazyMediaFade(".archive-grid img, .archive-grid video", {
    criticalCount: 6,
  });
} else {
  dismissPageLoader();
}
