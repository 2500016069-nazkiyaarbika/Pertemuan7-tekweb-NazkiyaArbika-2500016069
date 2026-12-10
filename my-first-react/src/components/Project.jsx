
import { useEffect, useRef, useState } from "react";

const cssProjects = `
.seksi-projects { position: relative; z-index: 3; margin-top: -44px; border-radius: 48px 48px 0 0; background: var(--ink); padding: 90px 0 0; border-top: 1px solid rgba(255,247,241,.12); }
.proj-header { text-align: center; margin-bottom: 54px; }
.proj-sub { margin: 12px auto 0; max-width: 46ch; color: var(--mute); }
.proj-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; padding-bottom: 100px; perspective: 1200px; }
.proj-card { position: relative; background: var(--panel); border-radius: 28px; overflow: hidden; border: 1px solid rgba(255,247,241,.12); display: flex; flex-direction: column; transform-style: preserve-3d; transition: transform .25s ease-out, box-shadow .45s, border-color .3s; transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); }
.proj-card::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .35s; background: radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.15), transparent 60%); }
.proj-card:hover { border-color: rgba(232,185,165,.7); box-shadow: 0 30px 60px rgba(0,0,0,.5), 0 0 40px rgba(217,143,145,.25); }
.proj-card:hover::after { opacity: 1; }
.proj-preview { height: 205px; display: grid; place-items: center; padding: 20px; overflow: hidden; position: relative; }
.proj-preview::before { content: ""; position: absolute; width: 220px; height: 220px; border-radius: 50%; background: rgba(255,255,255,.28); filter: blur(40px); transition: transform .8s var(--ease); }
.proj-card:hover .proj-preview::before { transform: scale(1.6) translate(20px, -10px); }
.bg-peach { background: linear-gradient(135deg, #E8B9A5, #D98F91); }
.bg-sage { background: linear-gradient(135deg, #D98F91, #D9A6A0); }
.bg-mentega { background: linear-gradient(135deg, #D9A6A0, #C98787); }
.mockup-box { position: relative; width: 100%; max-width: 220px; background: rgba(255,247,241,.96); color: #3B2925; border-radius: 14px; padding: 14px; box-shadow: 0 14px 30px rgba(0,0,0,.25); transition: transform .5s var(--ease); transform: translateZ(30px); }
.proj-card:hover .mockup-box { transform: translateZ(50px) scale(1.07) rotate(-2deg); }
.bar { height: 8px; border-radius: 6px; background: #E8B9A5; margin-top: 7px; }
.proj-body { padding: 26px; display: flex; flex-direction: column; justify-content: space-between; flex: 1; }
.proj-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
.proj-tag { font-size: .75rem; font-weight: 700; padding: 4px 11px; border-radius: 999px; background: rgba(217,166,160,.16); color: #F0C6BE; border: 1px solid rgba(217,166,160,.35); transition: background .3s, color .3s, border-color .3s; }
.proj-card:hover .proj-tag { background: rgba(243,215,184,.14); color: var(--butter); border-color: rgba(243,215,184,.4); }
.proj-title { font-family: 'Syne', sans-serif; font-size: 1.4rem; font-weight: 800; margin-bottom: 10px; }
.proj-desc { font-size: .94rem; color: var(--mute); line-height: 1.65; }
.btn-detail { position: relative; overflow: hidden; z-index: 0; display: inline-flex; align-items: center; gap: 8px; margin-top: 22px; text-decoration: none; background: var(--grad); color: var(--ink); font-size: .88rem; font-weight: 800; padding: 12px 20px; border-radius: 14px; width: fit-content; transition: transform .3s var(--ease); }
.btn-detail::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--butter); transform: translateX(-101%); transition: transform .45s var(--ease); }
.btn-detail:hover { transform: translateX(4px); }
.btn-detail:hover::before { transform: translateX(0); }
.btn-detail span { transition: transform .35s var(--ease); }
.btn-detail:hover span { transform: translate(3px, -3px) rotate(8deg); }

/* FOOTER */
.footer-gelap { position: relative; overflow: hidden; background: linear-gradient(160deg, #624740, #3B2925 70%); border-radius: 48px 48px 0 0; padding: 84px 0 44px; border-top: 1px solid rgba(255,247,241,.14); }
.footer-gelap::before { content: ""; position: absolute; width: 520px; height: 520px; left: -160px; top: -240px; border-radius: 50%; background: radial-gradient(circle, rgba(217,143,145,.4), transparent 65%); pointer-events: none; }
.footer-atas { position: relative; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 28px; padding-bottom: 48px; border-bottom: 1px solid rgba(255,247,241,.16); }
.footer-judul { font-family: 'Syne', sans-serif; font-size: clamp(2.4rem, 6vw, 3.8rem); font-weight: 800; line-height: 1.05; margin-top: 12px; }
.email-pill { position: relative; overflow: hidden; z-index: 0; display: inline-flex; align-items: center; gap: 12px; background: var(--butter); color: var(--ink); text-decoration: none; font-weight: 800; padding: 16px 26px; border-radius: 18px; word-break: break-all; transition: transform .3s var(--ease), box-shadow .3s; }
.email-pill::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--grad); transform: scaleX(0); transform-origin: left; transition: transform .5s var(--ease); }
.email-pill:hover { transform: translateY(-4px) scale(1.03); box-shadow: 0 16px 40px rgba(217,143,145,.4); }
.email-pill:hover::before { transform: scaleX(1); }
.email-pill span { transition: transform .35s var(--ease); }
.email-pill:hover span { transform: translate(4px, -4px); }
.footer-kolom { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; padding: 44px 0; font-size: .94rem; }
.footer-kolom h4 { font-size: .95rem; color: var(--butter); margin-bottom: 14px; }
.footer-kolom p { color: var(--mute); }
.footer-kolom a { color: var(--mute); text-decoration: none; display: block; padding: 4px 0; width: fit-content; transition: color .25s, transform .3s var(--ease); }
.footer-kolom a:hover { color: var(--snow); transform: translateX(8px); }
.footer-bawah { position: relative; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 14px; padding-top: 28px; border-top: 1px solid rgba(255,247,241,.16); font-size: .85rem; color: var(--mute); }
.footer-bawah a { color: var(--peach); text-decoration: none; font-weight: 800; transition: transform .3s var(--ease); }
.footer-bawah a:hover { transform: translateY(-4px); }

@media (max-width: 960px) { .proj-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 640px) {
  .proj-grid { grid-template-columns: 1fr; }
  .footer-kolom { grid-template-columns: 1fr; gap: 24px; }
  .seksi-projects, .footer-gelap { border-radius: 32px 32px 0 0; }
  .footer-atas { flex-direction: column; align-items: flex-start; }
}
@media (hover: none) { .proj-card { transform: none !important; } }
@media (prefers-reduced-motion: reduce) { .proj-card { transform: none !important; } .reveal { opacity: 1; transform: none; } }
`;

function Mockup({ tipe }) {
  if (tipe === "store") {
    return (
      <div className="mockup-box">
        <div
          style={{
            fontSize: 9,
            fontWeight: 800,
            color: "#A85F62",
            letterSpacing: ".08em",
          }}
        >
          BUSINESS PROCESS
        </div>
        <div style={{ fontSize: 13, fontWeight: 800, margin: "3px 0 8px" }}>
          Alur Kegiatan
        </div>
        <span
          style={{
            background: "#3B2925",
            color: "#fff",
            fontSize: 8,
            fontWeight: 700,
            padding: "3px 9px",
            borderRadius: 999,
          }}
        >
          Process Flow
        </span>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 6,
            marginTop: 10,
          }}
        >
          <div
            style={{ height: 24, borderRadius: 6, background: "#F0DAD3" }}
          />
          <div
            style={{ height: 24, borderRadius: 6, background: "#E8B9A5" }}
          />
          <div
            style={{ height: 24, borderRadius: 6, background: "#F3D7B8" }}
          />
        </div>
      </div>
    );
  }
  if (tipe === "calc") {
    const op = ["÷", "×", "-"];
    return (
      <div className="mockup-box" style={{ maxWidth: 185 }}>
        <div
          style={{
            background: "#F0DAD3",
            borderRadius: 8,
            padding: "5px 10px",
            textAlign: "right",
            fontWeight: 800,
            fontSize: 14,
          }}
        >
          SELECT *
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 4,
            marginTop: 8,
            textAlign: "center",
            fontSize: 9,
            fontWeight: 700,
          }}
        >
          {["FROM", "WHERE", "TABLE", "SQL", "ID", "NAME", "DATA", "OK"].map((b) => (
            <span
              key={b}
              style={{
                padding: "4px 0",
                borderRadius: 5,
                background: op.includes(b) ? "#D98F91" : "#F0DAD3",
                color: "#3B2925",
              }}
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="mockup-box">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontSize: 8, fontWeight: 800, color: "#A85F62" }}>
            SYSTEM PLANNING
          </div>
          <div style={{ fontSize: 13, fontWeight: 800 }}>
            Project Overview
          </div>
        </div>
        <span
          style={{
            width: 22,
            height: 22,
            borderRadius: "50%",
            background: "#F0DAD3",
            display: "grid",
            placeItems: "center",
            fontSize: 10,
            fontWeight: 800,
          }}
        >
          N
        </span>
      </div>
      <div style={{ display: "flex", gap: 5, margin: "8px 0 10px" }}>
        <span
          style={{
            background: "#D98F91",
            fontSize: 8,
            fontWeight: 700,
            padding: "2px 8px",
            borderRadius: 999,
          }}
        >
          Needs
        </span>
        <span
          style={{
            background: "#F0DAD3",
            fontSize: 8,
            fontWeight: 600,
            padding: "2px 8px",
            borderRadius: 999,
          }}
        >
          Plan
        </span>
        <span
          style={{
            background: "#F3D7B8",
            fontSize: 8,
            fontWeight: 600,
            padding: "2px 8px",
            borderRadius: 999,
          }}
        >
          Design
        </span>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        <div
          style={{ width: 28, height: 28, borderRadius: 6, background: "#E8B9A5" }}
        />
        <div
          style={{ width: 28, height: 28, borderRadius: 6, background: "#F0DAD3" }}
        />
      </div>
    </div>
  );
}

function Projects() {
  const daftarProyek = [
    {
      id: 1,
      judul: "Analisis Proses Bisnis Museum",
      deskripsi:
        "Mempelajari alur kegiatan dan layanan Museum Muhammadiyah melalui pemetaan proses menggunakan Bizagi, termasuk mengenali aktivitas yang bernilai tambah.",
      tags: ["Business Process", "Bizagi", "Analysis"],
      bg: "bg-peach",
      tipe: "store",
      link: "https://github.com",
    },
    {
      id: 2,
      judul: "Database & Pengolahan Data",
      deskripsi:
        "Mengeksplorasi pengelolaan basis data menggunakan MariaDB dan SQLyog, mulai dari memahami struktur tabel hingga menulis query untuk mengolah data.",
      tags: ["Database", "MariaDB", "SQL"],
      bg: "bg-sage",
      tipe: "calc",
      link: "https://github.com",
    },
    {
      id: 3,
      judul: "Perencanaan Sistem Informasi",
      deskripsi:
        "Belajar menyusun gambaran awal pengembangan perangkat lunak melalui identifikasi masalah, kebutuhan pengguna, dan dokumentasi perencanaan sistem.",
      tags: ["System Analysis", "BRD", "Planning"],
      bg: "bg-mentega",
      tipe: "menu",
      link: "https://github.com",
    },
  ];
  const email = "nazkiasyifa@gmail.com";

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
      { threshold: 0.1 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const miring = (event) => {
    const elemen = event.currentTarget;
    const batas = elemen.getBoundingClientRect();
    const x = (event.clientX - batas.left) / batas.width - 0.5;
    const y = (event.clientY - batas.top) / batas.height - 0.5;

    elemen.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    elemen.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
    elemen.style.setProperty("--mx", `${event.clientX - batas.left}px`);
    elemen.style.setProperty("--my", `${event.clientY - batas.top}px`);
  };

  const lurus = (event) => {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="seksi-projects" id="karya">
      <style>{cssProjects}</style>

      <section className="bungkus" ref={ref}>
        <div className={`proj-header reveal ${tampil ? "tampil" : ""}`}>
          <span className="tag-kecil">My Learning Journey</span>
          <h2 className="judul-seksi">Things I've Explored</h2>
          <p className="proj-sub">
            Beberapa pengalaman belajar dan tugas perkuliahan yang
            memperkenalkanku pada berbagai bidang Sistem Informasi.
          </p>
        </div>

        <div className="proj-grid">
          {daftarProyek.map((x, i) => (
            <article
              key={x.id}
              className={`proj-card reveal ${tampil ? "tampil" : ""}`}
              style={{ "--i": i + 1 }}
              onPointerMove={miring}
              onPointerLeave={lurus}
            >
              <div className={`proj-preview ${x.bg}`}>
                <Mockup tipe={x.tipe} />
              </div>
              <div className="proj-body">
                <div>
                  <div className="proj-tags">
                    {x.tags.map((t) => (
                      <span key={t} className="proj-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="proj-title">{x.judul}</h3>
                  <p className="proj-desc">{x.deskripsi}</p>
                </div>
                <a
                  href={x.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-detail"
                >
                  Lihat Cerita <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer-gelap" id="kontak">
        <div className="bungkus">
          <div className="footer-atas">
            <div>
              <span className="tag-kecil">Let's Get Connected</span>
              <h2 className="footer-judul">Let's talk.</h2>
              <p style={{ marginTop: 8, color: "var(--mute)" }}>
                Always happy to exchange ideas, learn together, and explore new
                opportunities.
              </p>
            </div>
            <div>
              <p
                style={{
                  fontSize: ".85rem",
                  marginBottom: 10,
                  color: "var(--mute)",
                }}
              >
                Email me at
              </p>
              <a href={`mailto:${email}`} className="email-pill">
                {email} <span>↗</span>
              </a>
            </div>
          </div>

          <div className="footer-kolom">
            <div>
              <h4>Location</h4>
              <p>Yogyakarta, Indonesia</p>
              <p style={{ marginTop: 4 }}>Universitas Ahmad Dahlan</p>
            </div>
            <div>
              <h4>Explore</h4>
              <a href="#atas">Home</a>
              <a href="#tentang">About Me</a>
              <a href="#karya">Projects</a>
            </div>
            <div>
              <h4>Find Me</h4>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                Instagram ↗
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="footer-bawah">
            <span>© 2026 Nazkiya Arbika Syifa Rajabi</span>
            <a href="#atas">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Projects;
