export function startCursor(cv, marker) {
  const ctx = cv.getContext("2d");
  let w = 0, h = 0, points = [], frame = 0;
  const resize = () => {
    // Keep the drawing buffer in device pixels, while its CSS box stays in viewport pixels.
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    cv.style.width = `${w}px`;
    cv.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const colors = {
    light: "37,99,235",
    dark: "167,139,250",
    cyberpunk: "34,211,238",
    groovy: "180,83,9",
    cosmic: "96,165,250",
  };
  const interactiveSelector = "a,button,[role=button],input,textarea,select,label,[data-cursor-hover]";
  const drawTrail = () => {
    frame = 0;
    const now = performance.now();
    const theme = document.documentElement.dataset.theme || "dark";
    const color = colors[theme] || colors.dark;
    const lifetime = theme === "groovy" ? 580 : 420;
    points = points.filter((point) => now - point.t < lifetime);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i];
      const fade = 1 - (now - b.t) / lifetime;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineWidth = Math.max(0.6, 4 * fade);
      ctx.strokeStyle = `rgba(${color},${0.72 * fade})`;
      ctx.shadowColor = `rgb(${color})`;
      ctx.shadowBlur = theme === "light" ? 4 : 8;
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
    if (points.length > 1) frame = requestAnimationFrame(drawTrail);
  };
  const move = (event) => {
    const theme = document.documentElement.dataset.theme || "dark";
    const color = colors[theme] || colors.dark;
    marker.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0) translate(-50%,-50%)`;
    marker.style.setProperty("--cursor-rgb", color);
    marker.dataset.hovered = String(event.target instanceof Element && !!event.target.closest(interactiveSelector));
    marker.dataset.visible = "true";
    points.push({ x: event.clientX, y: event.clientY, t: performance.now() });
    if (points.length > 54) points.splice(0, points.length - 54);
    if (!frame) frame = requestAnimationFrame(drawTrail);
  };
  const leave = () => {
    marker.dataset.visible = "false";
    points = [];
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    ctx.clearRect(0, 0, w, h);
  };
  const enter = () => { marker.dataset.visible = "true"; };
  const resizeWithCursor = () => { resize(); leave(); };

  resize();
  marker.dataset.visible = "false";
  document.body.classList.add("custom-cursor");
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerleave", leave);
  window.addEventListener("pointerenter", enter);
  window.addEventListener("resize", resizeWithCursor);

  return () => {
    if (frame) cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerleave", leave);
    window.removeEventListener("pointerenter", enter);
    window.removeEventListener("resize", resizeWithCursor);
    document.body.classList.remove("custom-cursor");
  };
}
