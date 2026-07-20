import { useEffect, useRef } from "react";

function StarsBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let animationId;
    let stars = [];
    const colors = ["#0077B6", "#00B4D8", "#48CAE4", "#90E0EF"];

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function makeStar(delayed) {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        baseSize: 1 + Math.random() * 1.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: delayed ? -Math.random() * 90 : 0,
        duration: 70 + Math.random() * 60
      };
    }

    function init() {
      resize();
      stars = [];
      const starCount = Math.floor((canvas.width * canvas.height) / 22000);
      for (let i = 0; i < starCount; i++) stars.push(makeStar(true));
    }

    function draw() {
      ctx.fillStyle = "#0B1120";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.life += 1;

        if (s.life < 0) continue;

        if (s.life > s.duration) {
          stars[i] = makeStar(false);
          stars[i].life = -Math.random() * 80;
          continue;
        }

        const t = s.life / s.duration;
        const envelope = Math.sin(t * Math.PI);
        const size = s.baseSize + envelope * 1.4;

        ctx.beginPath();
        ctx.arc(s.x, s.y, size, 0, Math.PI * 2);
        ctx.shadowBlur = 3 + envelope * 7;
        ctx.shadowColor = s.color;
        ctx.globalAlpha = envelope;
        ctx.fillStyle = s.color;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      }
      animationId = requestAnimationFrame(draw);
    }

    init();
    draw();

    window.addEventListener("resize", init);
    return () => {
      window.removeEventListener("resize", init);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

export default StarsBackground;
