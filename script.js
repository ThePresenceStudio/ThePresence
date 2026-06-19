/* ── 1. REACTIVE GRADIENT CANVAS ── */
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let W,
  H,
  mouse = { x: 0.5, y: 0.5 },
  target = { x: 0.5, y: 0.5 };

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);
window.addEventListener("mousemove", (e) => {
  target.x = e.clientX / W;
  target.y = e.clientY / H;
});

function drawBg() {
  mouse.x += (target.x - mouse.x) * 0.05;
  mouse.y += (target.y - mouse.y) * 0.05;
  const mx = mouse.x * W,
    my = mouse.y * H;

  ctx.fillStyle = "#1A0D0A";
  ctx.fillRect(0, 0, W, H);

  const ambient = ctx.createRadialGradient(
    W * 0.3,
    H * 0.4,
    0,
    W * 0.3,
    H * 0.4,
    W * 0.85,
  );
  ambient.addColorStop(0, "rgba(74,34,24,0.85)");
  ambient.addColorStop(0.5, "rgba(40,18,12,0.6)");
  ambient.addColorStop(1, "rgba(26,13,10,0)");
  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, W, H);

  const diag = ctx.createLinearGradient(0, 0, W, H);
  diag.addColorStop(0, "rgba(74,34,24,0.3)");
  diag.addColorStop(0.45, "rgba(26,13,10,0)");
  diag.addColorStop(1, "rgba(26,13,10,0.6)");
  ctx.fillStyle = diag;
  ctx.fillRect(0, 0, W, H);

  const r = Math.max(W, H) * 0.42;
  const torch = ctx.createRadialGradient(mx, my, 0, mx, my, r);
  torch.addColorStop(0, "rgba(164,87,42,0.22)");
  torch.addColorStop(0.25, "rgba(100,45,20,0.12)");
  torch.addColorStop(1, "rgba(26,13,10,0)");
  ctx.fillStyle = torch;
  ctx.fillRect(0, 0, W, H);

  const lg = ctx.createRadialGradient(
    W * 0.25,
    H * 0.5,
    0,
    W * 0.25,
    H * 0.5,
    W * 0.3,
  );
  lg.addColorStop(0, "rgba(74,34,24,0.5)");
  lg.addColorStop(1, "rgba(26,13,10,0)");
  ctx.fillStyle = lg;
  ctx.fillRect(0, 0, W, H);

  requestAnimationFrame(drawBg);
}
drawBg();

/* ── 2. CUSTOM CURSOR ── */
const dot = document.getElementById("cursor-dot");
const ring = document.getElementById("cursor-ring");
let cx = 0,
  cy = 0,
  rx = 0,
  ry = 0;
window.addEventListener("mousemove", (e) => {
  cx = e.clientX;
  cy = e.clientY;
});
function animCursor() {
  dot.style.left = cx + "px";
  dot.style.top = cy + "px";
  rx += (cx - rx) * 0.14;
  ry += (cy - ry) * 0.14;
  ring.style.left = rx + "px";
  ring.style.top = ry + "px";
  requestAnimationFrame(animCursor);
}
animCursor();

/* ── 3. CARD — GLOW + LIFT + SUBTLE TILT ── */
const isMobile = window.matchMedia("(max-width: 768px)").matches;

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;

    card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
    card.style.setProperty("--my", (py * 100).toFixed(1) + "%");

    if (!isMobile) {
      const tiltX = (py - 0.5) * -8;
      const tiltY = (px - 0.5) * 8;
      gsap.to(card, {
        rotateX: tiltX,
        rotateY: tiltY,
        translateZ: 16,
        transformPerspective: 900,
        duration: 0.5,
        ease: "power2.out",
      });
    }
  });

  card.addEventListener("mouseleave", () => {
    if (!isMobile) {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        translateZ: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.6)",
      });
    }
  });
});

/* ── 4. GSAP REVEAL ── */
const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
tl.to("#status", { opacity: 1, duration: 0.8, delay: 1 })
  .to("#logo-wrap", { opacity: 1, duration: 0.8 }, "-=0.6")
  .to("#brand-name", { opacity: 1, duration: 0.8 }, "-=0.8")
  .to("#brand-tagline", { opacity: 1, duration: 0.8 }, "-=0.7")
  .to("#brand-services", { opacity: 1, duration: 0.8 }, "-=0.6")
  .to("#section-label", { opacity: 1, duration: 0.6 }, "-=0.5")
  .to(
    ["#c1", "#c2", "#c3", "#c4"],
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power2.out",
    },
    "-=0.5",
  )
  .to("#bottom-bar", { opacity: 1, duration: 1 }, "-=0.4")
  .to("#contact-btn", { opacity: 1, duration: 0.9 }, "-=0.6");

/* ── 5. LOGO PARALLAX (desktop only) ── */
const logoImg = document.getElementById("logo-img");
if (!isMobile) {
  window.addEventListener("mousemove", (e) => {
    const xp = (e.clientX / window.innerWidth - 0.5) * 9;
    const yp = (e.clientY / window.innerHeight - 0.5) * 9;
    gsap.to(logoImg, { x: xp, y: yp, duration: 1.8, ease: "power1.out" });
  });
}

/* ── 6. MODAL ── */
const overlay = document.getElementById("modal-overlay");

function openModal() {
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

// close on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

/* ── 7. Brochure Download ── */
const brochureBtn = document.getElementById("brochure-btn");

brochureBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const message = `
The Presence — Studio Brochure

Our signature brochure is currently being curated and will be released soon.

Thank you for your patience.
`;

  alert(message);
});