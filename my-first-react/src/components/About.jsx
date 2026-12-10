
import { useEffect, useRef, useState } from "react";

const cssAbout = `
.seksi-about { position: relative; z-index: 2; margin-top: -50px; border-radius: 48px 48px 0 0; background: var(--ink2); padding: 90px 0 120px; border-top: 1px solid rgba(255,247,241,.12); box-shadow: 0 -20px 60px rgba(217,166,160,.15); }
.tag-kecil { display: inline-flex; align-items: center; gap: 8px; font-size: .82rem; font-weight: 800; color: var(--butter); background: rgba(243,215,184,.1); border: 1px solid rgba(243,215,184,.35); padding: 6px 14px; border-radius: 999px; }
.tag-kecil::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--butter); }
.judul-seksi { font-family: 'Syne', sans-serif; font-size: clamp(2.1rem, 4.8vw, 3.3rem); font-weight: 800; letter-spacing: -.03em; margin-top: 12px; line-height: 1.07; }

.reveal { opacity: 0; transform: translateY(40px); transition: opacity .9s var(--ease), transform .9s var(--ease); transition-delay: calc(var(--i, 0) * 110ms); }
.reveal.tampil { opacity: 1; transform: none; }

.about-grid { display: grid; grid-template-columns: .9fr 1.1fr; gap: 52px; align-items: start; }
.stat-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 30px; list-style: none; }
.stat-box { position: relative; overflow: hidden; background: var(--panel); padding: 18px 14px; border-radius: 20px; border: 1px solid rgba(255,247,241,.12); transition: transform .4s var(--ease), border-color .3s, box-shadow .4s; }
.stat-box::after { content: ""; position: absolute; inset: 0; background: linear-gradient(120deg, transparent 30%, rgba(255,255,255,.14) 50%, transparent 70%); transform: translateX(-120%); transition: transform .8s var(--ease); }
.stat-box:hover { transform: translateY(-6px) rotate(-1.5deg); border-color: var(--pink); box-shadow: 0 16px 36px rgba(217,143,145,.2); }
.stat-box:hover::after { transform: translateX(120%); }
.stat-angka { display: block; font-family: 'Syne', sans-serif; font-size: 1.9rem; font-weight: 800; line-height: 1.1; background: linear-gradient(90deg, var(--pink), var(--peach)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.stat-label { display: block; margin-top: 4px; font-size: .82rem; font-weight: 600; color: var(--mute); }
.bio-teks p { color: var(--mute); font-size: 1.04rem; margin-bottom: 16px; max-width: 62ch; }
.bio-teks p:first-child { color: var(--snow); font-size: 1.22rem; font-weight: 600; line-height: 1.55; }

/* SKILLS */
.skills-board { margin-top: 72px; border-radius: 32px; padding: 44px; position: relative; overflow: hidden; background: linear-gradient(145deg, var(--panel), #49332F); border: 1px solid rgba(255,247,241,.12); }
.skills-board::before { content: ""; position: absolute; width: 420px; height: 420px; right: -140px; top: -180px; border-radius: 50%; background: radial-gradient(circle, rgba(217,143,145,.4), transparent 65%); pointer-events: none; }
.skills-head { position: relative; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 30px; }
.skills-head p { font-size: .88rem; font-weight: 700; color: var(--mute); }
.skills-head h3 { font-family: 'Syne', sans-serif; font-size: 2rem; font-weight: 800; }
.badge-jumlah { background: var(--butter); color: var(--ink); font-size: .8rem; font-weight: 800; padding: 8px 16px; border-radius: 999px; }
.skills-list { position: relative; list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 16px; }
.skill-card { position: relative; overflow: hidden; border-radius: 22px; padding: 22px 24px; background: rgba(59,41,37,.6); border: 1px solid rgba(255,247,241,.12); transition: transform .45s var(--ease), border-color .3s, box-shadow .45s; }
.skill-card::before { content: ""; position: absolute; inset: 0; opacity: 0; transition: opacity .35s; pointer-events: none; background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(217,143,145,.28), transparent 70%); }
.skill-card:hover { transform: translateY(-8px) scale(1.02); border-color: rgba(232,185,165,.7); box-shadow: 0 22px 44px rgba(0,0,0,.4), 0 0 30px rgba(217,166,160,.3); }
.skill-card:hover::before { opacity: 1; }
.skill-atas { position: relative; display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.skill-nama { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 1.05rem; }
.titik-skill { width: 10px; height: 10px; border-radius: 50%; background: var(--pink); box-shadow: 0 0 12px var(--pink); transition: transform .4s var(--ease); }
.skill-card:hover .titik-skill { transform: scale(1.7); }
.skill-persen { font-family: 'Syne', sans-serif; font-size: 1.7rem; font-weight: 800; transition: color .3s; }
.skill-persen small { font-size: .9rem; color: var(--mute); }
.skill-card:hover .skill-persen { color: var(--butter); }
.skill-kat { position: relative; margin-top: 2px; font-size: .78rem; font-weight: 600; color: var(--mute); }
.track { position: relative; height: 12px; margin-top: 16px; border-radius: 999px; background: rgba(255,247,241,.1); overflow: hidden; }
.fill { position: relative; height: 100%; width: 0; border-radius: inherit; background: linear-gradient(90deg, var(--lilac), var(--pink) 60%, var(--peach)); transition: width 1.7s cubic-bezier(.2,.9,.1,1); transition-delay: calc(var(--i, 0) * 150ms + 300ms); }
.tampil .fill { width: var(--p); }
.fill::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 20%, rgba(255,255,255,.55) 50%, transparent 80%); background-size: 200% 100%; animation: kilau 2.4s linear infinite; }
@keyframes kilau { from { background-position: 200% 0; } to { background-position: -200% 0; } }

@media (max-width: 820px) {
  .about-grid { grid-template-columns: 1fr; gap: 30px; }
  .seksi-about { padding: 66px 0 90px; border-radius: 32px 32px 0 0; }
  .skills-board { padding: 26px 18px; margin-top: 50px; }
}
@media (max-width: 420px) { .stat-row { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; transform: none; } .fill { transition: none; } .fill::after { animation: none; } }
`;

function useTampil(ambang = 0.15) {
  const ref = useRef(null);
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTampil(true);
          io.disconnect();
        }
      },
      { threshold: ambang },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [ambang]);

  return [ref, tampil];
}

function Hitung({ ke, aktif, delay = 0 }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!aktif) return;

    let raf, mulai;
    const t = setTimeout(() => {
      const langkah = (ts) => {
        mulai = mulai ?? ts;
        const p = Math.min((ts - mulai) / 1700, 1);
        setN(Math.round((1 - Math.pow(1 - p, 3)) * ke));

        if (p < 1) raf = requestAnimationFrame(langkah);
      };

      raf = requestAnimationFrame(langkah);
    }, delay);

    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [aktif, ke, delay]);

  return <>{n}</>;
}

function About() {
  const bio = [
    "I am an Information Systems student at Universitas Ahmad Dahlan who enjoys discovering how technology can support people's daily activities.",
    "During my studies, I have explored different areas such as business process analysis, database management, system planning, and interface development.",
    "I enjoy working with others, exchanging ideas, and learning from every experience. I am still growing, and I see every challenge as an opportunity to improve.",
  ];
  const statistik = [
    { nilai: "03", label: "Semester · UAD" },
    { nilai: "SI", label: "Field of Study" },
    { nilai: "∞", label: "Curiosity to Learn" },
  ];
  const skills = [
    { id: 1, nama: "HTML", kategori: "Web Structure", persen: 80 },
    { id: 2, nama: "CSS", kategori: "Web Styling", persen: 75 },
    { id: 3, nama: "JavaScript", kategori: "Basic Programming", persen: 65 },
    { id: 4, nama: "SQL", kategori: "Database Query", persen: 70 },
    { id: 5, nama: "Figma", kategori: "Interface Design", persen: 65 },
  ];

  const [refAtas, atasTampil] = useTampil(0.15);
  const [refSkill, skillTampil] = useTampil(0.15);

  const sorot = (event) => {
    const batas = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      `${event.clientX - batas.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${event.clientY - batas.top}px`,
    );
  };

  return (
    <section className="seksi-about" id="tentang">
      <style>{cssAbout}</style>
      <div className="bungkus">
        <div className="about-grid" ref={refAtas}>
          <div className={`reveal ${atasTampil ? "tampil" : ""}`}>
            <span className="tag-kecil">A Little About Me</span>
            <h2 className="judul-seksi">Getting to Know Me</h2>
            <ul className="stat-row">
              {statistik.map((s) => (
                <li key={s.label} className="stat-box">
                  <span className="stat-angka">{s.nilai}</span>
                  <span className="stat-label">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bio-teks">
            {bio.map((t, i) => (
              <p
                key={i}
                className={`reveal ${atasTampil ? "tampil" : ""}`}
                style={{ "--i": i + 1 }}
              >
                {t}
              </p>
            ))}
          </div>
        </div>

        <div
          className={`skills-board reveal ${skillTampil ? "tampil" : ""}`}
          ref={refSkill}
        >
          <div className="skills-head">
            <div>
              <p>Tools &amp; Technologies · currently exploring</p>
              <h3>My Skills</h3>
            </div>
            <span className="badge-jumlah">0{skills.length} skills</span>
          </div>
          <ul className="skills-list">
            {skills.map((s, i) => (
              <li
                key={s.id}
                className={`skill-card ${skillTampil ? "tampil" : ""}`}
                style={{ "--i": i, "--p": `${s.persen}%` }}
                onPointerMove={sorot}
              >
                <div className="skill-atas">
                  <span className="skill-nama">
                    <span className="titik-skill" />
                    {s.nama}
                  </span>
                  <span className="skill-persen">
                    <Hitung
                      ke={s.persen}
                      aktif={skillTampil}
                      delay={300 + i * 150}
                    />
                    <small>%</small>
                  </span>
                </div>
                <p className="skill-kat">{s.kategori}</p>
                <div
                  className="track"
                  role="progressbar"
                  aria-valuenow={s.persen}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={s.nama}
                >
                  <div className="fill" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
