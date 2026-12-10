
import { useRef, useState } from "react";

const cssUtama = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  --ink: #3B2925;
  --ink2: #4A332F;
  --panel: #624740;
  --snow: #FFF7F1;
  --mute: #D9C4BA;
  --lilac: #D9A6A0;
  --pink: #D98F91;
  --peach: #E8B9A5;
  --butter: #F3D7B8;
  --grad: linear-gradient(135deg, #D98F91, #D9A6A0);
  --ease: cubic-bezier(.2,.8,.2,1);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { background: var(--ink); color: var(--snow); font-family: 'Manrope', system-ui, sans-serif; line-height: 1.65; overflow-x: hidden; }
::selection { background: var(--pink); color: var(--ink); }
a:focus-visible, button:focus-visible { outline: 3px solid var(--butter); outline-offset: 3px; }
.bungkus { max-width: 1120px; margin: 0 auto; padding: 0 20px; position: relative; z-index: 2; }

/* HERO + AURORA */
.hero-area { position: relative; padding: 0 0 130px; overflow: hidden; isolation: isolate; }
.aurora { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
.aurora i { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .5; animation: melayang 14s ease-in-out infinite alternate; }
.aurora i:nth-child(1) { width: 480px; height: 480px; background: var(--lilac); top: -150px; left: -120px; opacity: .45; }
.aurora i:nth-child(2) { width: 380px; height: 380px; background: var(--pink); top: 110px; right: -100px; opacity: .4; animation-delay: -5s; }
.aurora i:nth-child(3) { width: 320px; height: 320px; background: var(--peach); bottom: -120px; left: 38%; opacity: .25; animation-delay: -9s; }
@keyframes melayang { to { transform: translate(60px, 40px) scale(1.15); } }
.grid-halus { position: absolute; inset: 0; z-index: 0; pointer-events: none; background-image: linear-gradient(rgba(255,247,241,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,247,241,.05) 1px, transparent 1px); background-size: 56px 56px; mask-image: radial-gradient(circle at 50% 30%, #000 20%, transparent 70%); }
.spot { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: radial-gradient(520px circle at var(--sx, 50%) var(--sy, 30%), rgba(217,143,145,.2), transparent 60%); }

/* NAVBAR */
.nav-bar { position: relative; display: flex; align-items: center; justify-content: space-between; padding: 22px 0; gap: 12px; }
.logo-bulat { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; color: var(--snow); font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.1rem; }
.logo-titik { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--grad); color: var(--ink); transition: transform .5s var(--ease), box-shadow .4s; }
.logo-bulat:hover .logo-titik { transform: rotate(360deg) scale(1.1); box-shadow: 0 0 26px rgba(217,143,145,.6); }
.menu-tengah { display: flex; gap: 4px; padding: 6px; border-radius: 999px; background: rgba(98,71,64,.65); border: 1px solid rgba(255,247,241,.12); backdrop-filter: blur(12px); }
.menu-tengah a { position: relative; text-decoration: none; color: var(--mute); font-size: .9rem; font-weight: 700; padding: 8px 18px; border-radius: 999px; overflow: hidden; z-index: 0; transition: color .3s; }
.menu-tengah a::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; background: var(--grad); transform: scale(.4); opacity: 0; transition: transform .4s var(--ease), opacity .3s; }
.menu-tengah a:hover { color: var(--ink); }
.menu-tengah a:hover::before { transform: scale(1); opacity: 1; }
.btn-connect { text-decoration: none; background: var(--butter); color: var(--ink); font-weight: 800; font-size: .9rem; padding: 11px 22px; border-radius: 999px; transition: transform .3s var(--ease), box-shadow .3s; }
.btn-connect:hover { transform: translateY(-3px) scale(1.04); box-shadow: 0 12px 30px rgba(243,215,184,.35); }
.burger { display: none; width: 46px; height: 46px; border-radius: 14px; background: rgba(98,71,64,.8); border: 1px solid rgba(255,247,241,.18); cursor: pointer; flex-direction: column; justify-content: center; align-items: center; gap: 5px; }
.burger span { width: 20px; height: 2.5px; background: var(--snow); border-radius: 2px; transition: transform .3s var(--ease), opacity .2s; }
.burger.buka span:nth-child(1) { transform: translateY(7.5px) rotate(45deg); }
.burger.buka span:nth-child(2) { opacity: 0; }
.burger.buka span:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg); }

/* HERO CONTENT */
.hero-grid { display: grid; grid-template-columns: 1.1fr .9fr; align-items: center; gap: 52px; margin-top: 44px; }
.masuk { opacity: 0; transform: translateY(32px); animation: masuk .9s var(--ease) forwards; animation-delay: calc(var(--d, 0) * 120ms + 150ms); }
@keyframes masuk { to { opacity: 1; transform: none; } }
.lencana-status { display: inline-flex; align-items: center; gap: 10px; padding: 7px 16px; border-radius: 999px; margin-bottom: 22px; background: rgba(243,215,184,.1); border: 1px solid rgba(243,215,184,.4); color: var(--butter); font-size: .85rem; font-weight: 700; }
.lencana-status::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--butter); animation: denyut 1.8s infinite; }
@keyframes denyut { 0% { box-shadow: 0 0 0 0 rgba(243,215,184,.7); } 100% { box-shadow: 0 0 0 12px rgba(243,215,184,0); } }
.hero-judul { font-family: 'Syne', sans-serif; font-size: clamp(2.6rem, 6.6vw, 5.2rem); line-height: 1; font-weight: 800; letter-spacing: -.03em; }
.hero-judul span { display: block; background: linear-gradient(90deg, var(--pink), var(--peach), var(--lilac), var(--pink)); background-size: 250% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: alir 7s linear infinite; }
@keyframes alir { to { background-position: 250% 0; } }
.hero-sub { margin-top: 20px; font-weight: 700; display: flex; align-items: center; gap: 12px; }
.hero-sub::before { content: ""; flex: none; width: 34px; height: 3px; border-radius: 3px; background: var(--peach); }
.hero-desc { margin-top: 14px; max-width: 50ch; color: var(--mute); font-size: 1.05rem; }
.hero-aksi { margin-top: 32px; display: flex; flex-wrap: wrap; gap: 14px; }
.btn-gelap, .btn-garis { position: relative; z-index: 0; overflow: hidden; text-decoration: none; font-weight: 800; padding: 14px 28px; border-radius: 999px; transition: transform .3s var(--ease), box-shadow .3s, color .35s; }
.btn-gelap { background: var(--grad); color: var(--ink); }
.btn-garis { border: 2px solid rgba(255,247,241,.35); color: var(--snow); padding: 12px 26px; }
.btn-gelap::after, .btn-garis::after { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--butter); transform: translateY(101%); transition: transform .45s var(--ease); }
.btn-gelap:hover, .btn-garis:hover { transform: translateY(-4px); color: var(--ink); }
.btn-gelap:hover { box-shadow: 0 14px 34px rgba(217,143,145,.45); }
.btn-gelap:hover::after, .btn-garis:hover::after { transform: translateY(0); }

/* VISUAL HERO */
.panggung-foto { position: relative; width: min(100%, 400px); aspect-ratio: 1 / 1.05; margin: 0 auto; perspective: 900px; }
.jendela { position: absolute; inset: 6% 4% 8% 4%; background: linear-gradient(160deg, var(--panel), var(--ink2)); border: 1px solid rgba(255,247,241,.2); border-radius: 26px; overflow: hidden; box-shadow: 0 30px 70px rgba(0,0,0,.5), 0 0 60px rgba(217,166,160,.3); transition: transform .25s ease-out; transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); }
.jendela-bar { display: flex; gap: 7px; padding: 14px 18px; border-bottom: 1px solid rgba(255,247,241,.1); }
.jendela-bar i { width: 11px; height: 11px; border-radius: 50%; background: var(--pink); }
.jendela-bar i:nth-child(2) { background: var(--butter); } .jendela-bar i:nth-child(3) { background: var(--lilac); }
.kode { padding: 20px; font-family: ui-monospace, Menlo, monospace; font-size: clamp(.72rem, 2.2vw, .88rem); line-height: 1.9; }
.kode .k { color: var(--pink); font-weight: 700; } .kode .s { color: var(--butter); } .kode .g { color: var(--mute); }
.kode div { white-space: nowrap; overflow: hidden; width: 0; animation: ketik .9s steps(24) forwards; animation-delay: calc(var(--n) * 450ms + 900ms); }
@keyframes ketik { to { width: 100%; } }
.stiker { position: absolute; z-index: 3; padding: 8px 16px; border-radius: 999px; font-weight: 800; font-size: .85rem; color: var(--ink); box-shadow: 0 10px 24px rgba(0,0,0,.35); animation: goyang 4s ease-in-out infinite alternate; transform: translate(calc(var(--gx, 0px) * var(--k, 1)), calc(var(--gy, 0px) * var(--k, 1))); }
.stiker.s1 { top: 0; right: 0; background: var(--pink); --k: 1.4; }
.stiker.s2 { bottom: 12%; left: -4%; background: var(--butter); --k: -1.2; animation-delay: -2s; }
.stiker.s3 { bottom: 0; right: 6%; background: var(--lilac); --k: 1.1; animation-delay: -1s; }
@keyframes goyang { from { rotate: -4deg; } to { rotate: 4deg; translate: 0 -8px; } }

/* KARAKTER */
.arch { position: absolute; inset: 4% 6% 6% 6%; border-radius: 190px 190px 32px 32px; overflow: hidden; background: radial-gradient(circle at 50% 28%, #A7796F 0%, #624740 72%); border: 1px solid rgba(255,247,241,.25); box-shadow: 0 30px 70px rgba(0,0,0,.5), 0 0 60px rgba(217,143,145,.3); transition: transform .25s ease-out; transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); }
.arch svg { position: absolute; left: 0; bottom: 0; width: 100%; height: auto; overflow: visible; }
.karakter { animation: napas 4s ease-in-out infinite; }
@keyframes napas { 50% { transform: translateY(-6px); } }
.kedip { transform-box: fill-box; transform-origin: center; animation: kedip 4.5s infinite; }
@keyframes kedip { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(.1); } }
.lambai { transform-box: view-box; transform-origin: 238px 284px; animation: lambai 1.2s ease-in-out infinite alternate; }
@keyframes lambai { from { transform: rotate(-9deg); } to { transform: rotate(13deg); } }
.apung { animation: apung 3s ease-in-out infinite alternate; }
@keyframes apung { to { transform: translateY(-9px); } }
.kerlip { transform-box: fill-box; transform-origin: center; animation: kerlip 2.4s ease-in-out infinite; }
@keyframes kerlip { 50% { transform: scale(.55) rotate(25deg); opacity: .6; } }

@media (max-width: 860px) {
  .menu-tengah { display: none; position: absolute; top: calc(100% + 4px); left: 0; right: 0; flex-direction: column; border-radius: 22px; padding: 10px; z-index: 20; background: rgba(74,51,47,.96); }
  .menu-tengah.buka { display: flex; }
  .menu-tengah a { padding: 12px 16px; }
  .burger { display: flex; }
  .btn-connect { display: none; }
  .hero-grid { grid-template-columns: 1fr; gap: 44px; margin-top: 24px; }
  .hero-area { padding-bottom: 100px; }
}
@media (max-width: 480px) { .btn-gelap, .btn-garis { width: 100%; text-align: center; } .stiker.s2 { left: 0; } }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .masuk { opacity: 1; transform: none; } .kode div { width: 100%; }
}
`;

function Header() {
  const namaDepan = "Nazkiya Arbika";
  const namaBelakang = "Syifa Rajabi";
  const brand = "Nazkiya.";
  const email = "nazkiasyifa@gmail.com";
  const [buka, setBuka] = useState(false);
  const area = useRef(null);
  const panggung = useRef(null);

  const lepas = () => {
    const elemenPanggung = panggung.current;
    if (!elemenPanggung) return;

    ["--rx", "--ry"].forEach((properti) =>
      elemenPanggung.style.setProperty(properti, "0deg"),
    );
    ["--gx", "--gy"].forEach((properti) =>
      elemenPanggung.style.setProperty(properti, "0px"),
    );
  };

  const gerak = (event) => {
    const elemenArea = area.current;
    if (elemenArea) {
      const batasArea = elemenArea.getBoundingClientRect();
      elemenArea.style.setProperty(
        "--sx",
        `${event.clientX - batasArea.left}px`,
      );
      elemenArea.style.setProperty(
        "--sy",
        `${event.clientY - batasArea.top}px`,
      );
    }

    const elemenPanggung = panggung.current;
    if (!elemenPanggung) return;

    const batasPanggung = elemenPanggung.getBoundingClientRect();
    const x = (event.clientX - batasPanggung.left) / batasPanggung.width - 0.5;
    const y = (event.clientY - batasPanggung.top) / batasPanggung.height - 0.5;
    if (Math.abs(x) > 1 || Math.abs(y) > 1) return lepas();

    elemenPanggung.style.setProperty("--rx", `${(-y * 12).toFixed(2)}deg`);
    elemenPanggung.style.setProperty("--ry", `${(x * 14).toFixed(2)}deg`);
    elemenPanggung.style.setProperty("--gx", `${(x * 24).toFixed(1)}px`);
    elemenPanggung.style.setProperty("--gy", `${(y * 24).toFixed(1)}px`);
  };

  return (
    <header
      className="hero-area"
      id="atas"
      ref={area}
      onPointerMove={gerak}
      onPointerLeave={lepas}
    >
      <style>{cssUtama}</style>
      <div className="aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="grid-halus" aria-hidden="true" />
      <div className="spot" aria-hidden="true" />

      <div className="bungkus">
        <nav className="nav-bar masuk" aria-label="Navigasi utama">
          <a href="#atas" className="logo-bulat">
            <span className="logo-titik">N</span>
            <span>{brand}</span>
          </a>
          <div
            className={`menu-tengah ${buka ? "buka" : ""}`}
            onClick={() => setBuka(false)}
          >
            <a href="#atas">Home</a>
            <a href="#tentang">Tentang</a>
            <a href="#karya">Projects</a>
            <a href="#kontak">Kontak</a>
          </div>
          <a href={`mailto:${email}`} className="btn-connect">
            Let&apos;s Connect
          </a>
          <button
            className={`burger ${buka ? "buka" : ""}`}
            aria-label="Buka menu"
            aria-expanded={buka}
            onClick={() => setBuka(!buka)}
          >
            <span /><span /><span />
          </button>
        </nav>

        <div className="hero-grid">
          <div>
            <div className="lencana-status masuk" style={{ "--d": 1 }}>Halo, aku · Information Systems Student</div>
            <h1 className="hero-judul masuk" style={{ "--d": 2 }}>
              {namaDepan}
              <span>{namaBelakang}</span>
            </h1>
            <p className="hero-sub masuk" style={{ "--d": 3 }}>Information Systems Student · Curious Learner</p>
            <p className="hero-desc masuk" style={{ "--d": 4 }}>
              I enjoy exploring how technology, people, and business processes
              connect. Every new project gives me a chance to learn, create, and
              grow through meaningful experiences.
            </p>
            <div className="hero-aksi masuk" style={{ "--d": 5 }}>
              <a href="#karya" className="btn-gelap">Lihat Perjalananku</a>
              <a href={`mailto:${email}`} className="btn-garis">
                Ayo Terhubung!
              </a>
            </div>
          </div>

          <div
            className="panggung-foto masuk"
            style={{ "--d": 3 }}
            ref={panggung}
          >
            <div
              className="arch"
              role="img"
              aria-label="Ilustrasi Nazkiya, perempuan berkerudung dan berkacamata, sedang melambai di depan laptop"
            >
              <svg viewBox="0 0 320 340" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <g className="apung" style={{ animationDelay: "-1s" }}>
                  <rect x="16" y="58" width="58" height="28" rx="14" fill="#F3D7B8" />
                  <text x="45" y="77" textAnchor="middle" fontSize="14" fontWeight="800" fill="#3B2925" fontFamily="ui-monospace, monospace">{"</>"}</text>
                </g>
                <path className="kerlip" d="M40 166 L44 178 L56 182 L44 186 L40 198 L36 186 L24 182 L36 178Z" fill="#F3D7B8" />
                <path className="kerlip" style={{ animationDelay: "-1.2s" }} d="M285 100 C268 88 274 74 285 83 C296 74 302 88 285 100Z" fill="#D98F91" />

                <g className="karakter">
                  <path d="M82 288 Q76 304 102 302" stroke="#D98F91" strokeWidth="26" strokeLinecap="round" fill="none" />
                  <path d="M50 340 C50 285 95 252 160 252 C225 252 270 285 270 340 Z" fill="#D98F91" />
                  <path d="M160 36 C98 36 76 88 78 140 C80 192 60 218 42 262 Q160 296 278 262 C260 218 240 192 242 140 C244 88 222 36 160 36 Z" fill="#D9A6A0" />
                  <path d="M58 244 Q160 290 262 244 Q264 254 278 262 Q160 296 42 262 Q56 254 58 244Z" fill="#C98787" opacity=".75" />
                  <path d="M108 168 C118 212 202 212 212 168 C220 208 200 238 160 240 C120 238 100 208 108 168Z" fill="#C98787" />
                  <ellipse cx="160" cy="148" rx="50" ry="56" fill="#F7D5C1" />
                  <path d="M108 142 C106 98 132 84 160 84 C188 84 214 98 212 142 C198 120 180 112 160 112 C140 112 122 120 108 142Z" fill="#D9A6A0" stroke="#C98787" strokeWidth="2" />
                  <ellipse cx="122" cy="170" rx="9" ry="6" fill="#D98F91" opacity=".45" />
                  <ellipse cx="198" cy="170" rx="9" ry="6" fill="#D98F91" opacity=".45" />
                  <g className="kedip">
                    <ellipse cx="140" cy="150" rx="5" ry="6.5" fill="#4A332F" />
                    <ellipse cx="180" cy="150" rx="5" ry="6.5" fill="#4A332F" />
                    <circle cx="142" cy="147.5" r="1.8" fill="#fff" />
                    <circle cx="182" cy="147.5" r="1.8" fill="#fff" />
                  </g>
                  <g fill="rgba(255,255,255,.2)" stroke="#4A332F" strokeWidth="4">
                    <circle cx="140" cy="150" r="18" />
                    <circle cx="180" cy="150" r="18" />
                  </g>
                  <path d="M158 148 Q160 145 162 148 M122 146 L111 143 M198 146 L209 143" stroke="#4A332F" strokeWidth="4" strokeLinecap="round" fill="none" />
                  <path d="M160 160 q-3 5 0 7" stroke="#C98787" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  <path d="M147 176 Q160 189 173 176" stroke="#4A332F" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <rect x="92" y="290" width="136" height="56" rx="10" fill="#624740" stroke="#D9A6A0" strokeWidth="2" />
                  <circle cx="160" cy="318" r="8" fill="#F3D7B8" />
                  <circle cx="106" cy="302" r="12" fill="#F7D5C1" />
                  <g className="lambai">
                    <path d="M236 286 L274 224" stroke="#D98F91" strokeWidth="28" strokeLinecap="round" fill="none" />
                    <circle cx="277" cy="214" r="14" fill="#F7D5C1" />
                  </g>
                </g>

                <g className="apung">
                  <rect x="238" y="140" width="62" height="28" rx="14" fill="#F3D7B8" />
                  <path d="M262 168 L268 178 L274 168Z" fill="#F3D7B8" />
                  <text x="269" y="159" textAnchor="middle" fontSize="13" fontWeight="800" fill="#3B2925" fontFamily="Manrope, sans-serif">Halo!</text>
                </g>
              </svg>
            </div>
            <span className="stiker s1">Semester 3 · UAD</span>
            <span className="stiker s2">Growing &amp; Exploring</span>
            <span className="stiker s3">Learn · Create · Grow</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
