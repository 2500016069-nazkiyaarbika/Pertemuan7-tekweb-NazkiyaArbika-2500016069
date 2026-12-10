import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------
   Gaya
   Palet: kobalt #2A3BF0, indigo #0B0F3B, kuning #FFD400, pink #FF4FA3,
          mint #3DDC97, merah #E5322D, lavender #F3EFFF
   Huruf: Syne (judul & angka), Instrument Sans (teks)
------------------------------------------------------------------- */
const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

.lt-halaman {
  --kobalt: #2a3bf0;
  --kobalt-tua: #1a25b5;
  --indigo: #0b0f3b;
  --kuning: #ffd400;
  --pink: #ff4fa3;
  --mint: #3ddc97;
  --merah: #e5322d;
  --lavender: #f3efff;
  --miring: 5vw;

  overflow-x: clip;
  background:
    radial-gradient(ellipse at 12% 35%, #ffffffa6 0, transparent 34%),
    var(--lavender);
  color: var(--indigo);
  font-family: 'DM Sans', system-ui, sans-serif;
  font-size: 1rem;
  line-height: 1.5;
  letter-spacing: -0.01em;
}
.lt-halaman *, .lt-halaman *::before, .lt-halaman *::after { box-sizing: border-box; }
.lt-halaman h1, .lt-halaman h2, .lt-halaman p, .lt-halaman ol { margin: 0; }
.lt-halaman ::selection { background: var(--pink); color: #fff; }

.lt-tampil {
  font-family: 'Space Grotesk', 'Arial Black', system-ui, sans-serif;
  font-feature-settings: "ss01" on;
}

.lt-dalam {
  position: relative;
  z-index: 1;
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

/* ---------- Pita warna miring ---------- */
.lt-pita { position: relative; }
.lt-pita-1 {
  z-index: 3;
  overflow: hidden;
  padding: 4rem 0 calc(6rem + var(--miring));
  background:
    radial-gradient(circle at 88% 18%, #ffffff18 0 1px, transparent 2px),
    radial-gradient(circle at 82% 20%, #ffffff16, transparent 24%),
    linear-gradient(135deg, #2638ed 0%, #202fcf 58%, #1726b8 100%);
  background-size: 22px 22px, auto, auto;
  color: #fff;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - var(--miring)));
}
.lt-pita-2 {
  z-index: 2;
  margin-top: calc(var(--miring) * -1);
  padding: calc(5rem + var(--miring)) 0 calc(6rem + var(--miring));
  background: linear-gradient(125deg, #ffe15a 0%, var(--kuning) 55%, #ffc928 100%);
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - var(--miring)), 0 100%);
}
.lt-pita-3 {
  z-index: 1;
  margin-top: calc(var(--miring) * -1);
  padding: calc(5rem + var(--miring)) 0 6rem;
  background:
    radial-gradient(ellipse at 90% 15%, #ffffffc9 0, transparent 32%),
    var(--lavender);
}

.lt-bagian-judul {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 2rem;
  font-size: clamp(1.4rem, 3.6vw, 1.9rem);
  font-weight: 700;
  letter-spacing: -0.04em;
}
.lt-bagian-judul::after {
  width: clamp(2.2rem, 8vw, 4rem);
  height: 0.3rem;
  border-radius: 999px;
  background: var(--pink);
  content: "";
}

/* ---------- Hero ---------- */
.lt-bulat {
  position: absolute;
  top: calc(var(--miring) * -1);
  right: -8vw;
  z-index: 0;
  width: clamp(220px, 36vw, 460px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, #293bdc, var(--kobalt-tua) 72%);
  box-shadow: inset -24px -24px 0 #0b0f3b12;
}
.lt-titik {
  position: absolute;
  z-index: 0;
  border-radius: 50%;
  box-shadow: 0 8px 24px #0b0f3b25;
}
.lt-titik-1 { top: 3.2rem; right: 26vw; width: 34px; height: 34px; background: var(--pink); }
.lt-titik-2 { top: 9rem; right: 4vw; width: 20px; height: 20px; background: var(--kuning); }
.lt-titik-3 { top: 14rem; right: 18vw; width: 26px; height: 26px; background: var(--mint); }

.lt-judul {
  font-size: clamp(2.6rem, 10.5vw, 7.5rem);
  font-weight: 800;
  line-height: 0.92;
  letter-spacing: -0.075em;
  text-shadow: 0 4px 0 #0b0f3b1a;
}
.lt-kata {
  display: block;
  transform-origin: left center;
  transition: color 0.3s ease, transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.lt-sub {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-top: 1.6rem;
  font-size: 1.15rem;
  font-weight: 500;
}
.lt-sks {
  padding: 0.2rem 1rem;
  border-radius: 999px;
  background: var(--kuning);
  color: var(--indigo);
  font-weight: 700;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.lt-expr { margin-top: 5rem; }
.lt-hitung {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.25rem;
}
.lt-ubin {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: clamp(130px, 34vw, 170px);
  aspect-ratio: 1;
  color: var(--indigo);
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s ease;
}
.lt-ubin b {
  font-size: clamp(3.2rem, 11vw, 4.6rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.08em;
}
.lt-ubin small { font-size: 0.95rem; font-weight: 600; }
.lt-ubin-uts {
  background: linear-gradient(145deg, #ffe55c, var(--kuning) 62%, #ffc928);
  border-radius: 50%;
  box-shadow: 0 14px 32px #0b0f3b20;
}
.lt-ubin-uas {
  background: linear-gradient(145deg, #ff73b7, var(--pink) 62%, #f02d8a);
  border-radius: 36px;
  box-shadow: 0 14px 32px #0b0f3b20;
}
.lt-op {
  font-size: clamp(2rem, 7vw, 3.2rem);
  font-weight: 800;
  line-height: 1;
}

.lt-dial {
  position: relative;
  width: clamp(210px, 56vw, 270px);
  aspect-ratio: 1;
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.45s ease;
}
.lt-dial svg { display: block; width: 100%; height: 100%; transform: rotate(-90deg); }
.lt-dial circle { fill: none; stroke-width: 22; }
.lt-dial-trek { stroke: var(--kobalt-tua); }
.lt-dial-isi { stroke: var(--mint); stroke-linecap: round; }
.lt-dial-angka {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.lt-dial-angka b {
  font-size: clamp(2.8rem, 9vw, 3.8rem);
  font-weight: 800;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.lt-dial-angka small { margin-top: 0.2rem; font-size: 0.95rem; font-weight: 600; }

/* ---------- Conditional: segel ---------- */
.lt-putusan {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2.5rem 4.5rem;
}
.lt-segel-wadah {
  position: relative;
  width: clamp(240px, 62vw, 340px);
  aspect-ratio: 1;
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.45s ease;
}
.lt-segel {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: rotate(-6deg);
}
.lt-segel-masuk { animation: lt-hantam 0.6s cubic-bezier(0.2, 0.9, 0.25, 1.25) both; }
.lt-segel svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.lt-segel-isi {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.lt-segel-isi strong {
  display: flex;
  flex-direction: column;
  font-size: clamp(1.8rem, 7vw, 2.7rem);
  font-weight: 800;
  line-height: 0.98;
  letter-spacing: -0.06em;
}
.lt-segel-isi span { margin-top: 0.5rem; font-size: 0.9rem; font-weight: 700; }

@keyframes lt-hantam {
  from { opacity: 0; transform: scale(2.6) rotate(14deg); }
  70% { opacity: 1; }
  to { opacity: 1; transform: scale(1) rotate(-6deg); }
}

.lt-konfeti {
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--w);
  height: calc(var(--w) * 1.6);
  margin: -6px;
  border-radius: var(--b);
  background: var(--c);
  opacity: 0;
  pointer-events: none;
  animation: lt-meledak 1.6s cubic-bezier(0.15, 0.7, 0.3, 1) calc(0.45s + var(--d)) both;
}
@keyframes lt-meledak {
  0% { opacity: 0; transform: translate(0, 0) rotate(0) scale(0.3); }
  12% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--x), calc(var(--y) + 90px)) rotate(var(--r)) scale(1); }
}

.lt-selamat {
  max-width: 11em;
  font-size: clamp(1.7rem, 5vw, 2.8rem);
  font-weight: 800;
  line-height: 1.55;
  letter-spacing: -0.06em;
}
.lt-selamat span {
  padding: 0.05em 0.35em;
  background: var(--indigo);
  color: var(--kuning);
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}

/* ---------- List: papan nilai ---------- */
.lt-daftar { list-style: none; padding: 0; }
.lt-baris {
  display: grid;
  grid-template-columns: clamp(2.6rem, 8vw, 4rem) 1fr;
  gap: 0 1rem;
  align-items: start;
  margin-bottom: 0.75rem;
  padding: 1.35rem 1rem;
  border: 1px solid #0b0f3b14;
  border-top: 3px solid var(--indigo);
  border-radius: 0.75rem;
  background: #ffffff70;
  box-shadow: 0 8px 24px #0b0f3b08;
  transition: transform 0.35s ease, background-color 0.35s ease, box-shadow 0.35s ease;
}
.lt-baris:last-child { border-bottom: 1px solid #0b0f3b14; }
.lt-no {
  font-size: clamp(2rem, 7vw, 3.2rem);
  font-weight: 800;
  line-height: 1;
  color: var(--kobalt);
  transition: transform 0.35s ease, color 0.35s ease;
}
.lt-atas {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 0.75rem;
  margin-bottom: 0.85rem;
}
.lt-nama {
  font-size: clamp(1.25rem, 4vw, 1.9rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  transition: color 0.3s ease, letter-spacing 0.3s ease;
}
.lt-koreksi {
  text-decoration: underline wavy var(--merah);
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
}
.lt-pil {
  padding: 0.25rem 0.95rem;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 700;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.lt-pil-ok { background: var(--mint); color: var(--indigo); }
.lt-pil-no { background: var(--merah); color: #fff; }

.lt-batang {
  position: relative;
  height: 2.9rem;
  border-radius: 999px;
  background: #ddd8f5;
}
.lt-batang::after {
  content: '';
  position: absolute;
  top: -0.45rem;
  bottom: -0.45rem;
  left: var(--batas);
  z-index: 2;
  width: 4px;
  transform: translateX(-2px);
  background: var(--indigo);
  outline: 1.5px solid #fff;
}
.lt-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  height: 100%;
  padding-right: 1.1rem;
  overflow: hidden;
  border-radius: 999px;
  white-space: nowrap;
  color: #fff;
  font-family: 'Space Grotesk', 'Arial Black', system-ui, sans-serif;
  font-size: 1.35rem;
  font-weight: 800;
  transform-origin: left center;
  transition:
    width 1s cubic-bezier(0.2, 0.8, 0.2, 1) calc(var(--i) * 0.14s),
    transform 0.3s ease,
    filter 0.3s ease,
    box-shadow 0.3s ease;
}
.lt-bar-ok { background: var(--kobalt); }
.lt-bar-no { background: var(--merah); }

.lt-catatan { margin-top: 1.1rem; font-size: 1rem; font-weight: 500; }

@media (hover: hover) {
  .lt-pita-1:hover .lt-bulat { transform: translate(-10px, 8px) scale(1.04); }
  .lt-pita-1:hover .lt-titik-1 { transform: translateY(-8px) scale(1.2); }
  .lt-pita-1:hover .lt-titik-2 { transform: translate(-6px, 7px) scale(1.25); }
  .lt-pita-1:hover .lt-titik-3 { transform: translate(7px, -6px) scale(1.15); }
  .lt-judul:hover .lt-kata { transform: translateX(10px) skewX(-3deg); }
  .lt-judul:hover .lt-kata:first-child { color: var(--kuning); }
  .lt-judul:hover .lt-kata:last-child { color: var(--mint); }
  .lt-sks:hover { transform: translateY(-4px) rotate(-4deg); box-shadow: 0 8px 0 var(--indigo); }
  .lt-ubin:hover { transform: translateY(-10px) rotate(-4deg) scale(1.04); box-shadow: 0 18px 30px #0b0f3b35; }
  .lt-ubin-uas:hover { transform: translateY(-10px) rotate(4deg) scale(1.04); }
  .lt-dial:hover { transform: scale(1.06) rotate(3deg); filter: drop-shadow(0 14px 14px #0b0f3b35); }
  .lt-segel-wadah:hover { transform: translateY(-8px) scale(1.03); filter: drop-shadow(0 14px 14px #0b0f3b30); }
  .lt-baris:hover { transform: translateX(8px); background-color: #ffffffa8; box-shadow: 0 10px 24px #0b0f3b12; }
  .lt-baris:hover .lt-no { transform: rotate(-8deg) scale(1.1); color: var(--pink); }
  .lt-baris:hover .lt-nama { letter-spacing: 0.01em; }
  .lt-pil:hover { transform: translateY(-3px) scale(1.06); box-shadow: 0 6px 12px #0b0f3b20; }
  .lt-batang:hover .lt-bar { transform: scaleY(1.12); filter: brightness(1.12); box-shadow: 0 5px 14px #0b0f3b30; }
}

@media (prefers-reduced-motion: reduce) {
  .lt-segel { opacity: 1; }
  .lt-segel-masuk { animation: none; }
  .lt-konfeti { display: none; }
  .lt-halaman *, .lt-halaman *::before, .lt-halaman *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
`;

/* ------------------------------------------------------------------
   Data dekoratif (dihitung sekali di luar komponen)
------------------------------------------------------------------- */

// Bentuk bintang bergerigi untuk segel
const TITIK_SEGEL = Array.from({ length: 56 }, (_, i) => {
  const sudut = (Math.PI * i) / 28;
  const jari = i % 2 ? 82 : 94;
  return `${(100 + jari * Math.cos(sudut)).toFixed(2)},${(100 + jari * Math.sin(sudut)).toFixed(2)}`;
}).join(" ");

// Konfeti: posisi dibuat deterministik supaya tidak berubah tiap render
const WARNA_KONFETI = ["#2A3BF0", "#FF4FA3", "#3DDC97", "#0B0F3B", "#FFFFFF"];
const KONFETI = Array.from({ length: 30 }, (_, i) => {
  const sudut = (i / 30) * Math.PI * 2 + (i % 3) * 0.12;
  const jarak = 150 + ((i * 53) % 110);
  return {
    "--x": `${Math.round(Math.cos(sudut) * jarak)}px`,
    "--y": `${Math.round(Math.sin(sudut) * jarak * 0.8 - 20)}px`,
    "--r": `${((i * 97) % 720) - 360}deg`,
    "--w": `${8 + (i % 3) * 3}px`,
    "--c": WARNA_KONFETI[i % WARNA_KONFETI.length],
    "--b": i % 4 === 0 ? "50%" : "2px",
    "--d": `${(i % 5) * 0.04}s`,
  };
});

const JARI_DIAL = 96;
const KELILING_DIAL = 2 * Math.PI * JARI_DIAL;

/* ------------------------------------------------------------------
   Hook kecil
------------------------------------------------------------------- */

// Angka naik dari 0 sampai target
function useHitungNaik(target, durasi = 1700) {
  const [nilai, setNilai] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setNilai(target);
      return undefined;
    }
    let raf;
    let mulai;
    const langkah = (waktu) => {
      if (mulai === undefined) mulai = waktu;
      const p = Math.min((waktu - mulai) / durasi, 1);
      setNilai(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(langkah);
    };
    raf = requestAnimationFrame(langkah);
    return () => cancelAnimationFrame(raf);
  }, [target, durasi]);

  return nilai;
}

// Mengembalikan true saat elemen pertama kali terlihat di layar
function useMuncul(ambang = 0.35) {
  const ref = useRef(null);
  const [muncul, setMuncul] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window)) {
      setMuncul(true);
      return undefined;
    }
    const pengamat = new IntersectionObserver(
      ([entri]) => {
        if (entri.isIntersecting) {
          setMuncul(true);
          pengamat.disconnect();
        }
      },
      { threshold: ambang }
    );
    pengamat.observe(el);
    return () => pengamat.disconnect();
  }, [ambang]);

  return [ref, muncul];
}

/* ------------------------------------------------------------------
   Komponen
------------------------------------------------------------------- */
function Latihan() {
  // --- Expression ---
  const mataKuliah = "Teknologi Web";
  const sks = 3;
  const nilaiUTS = 85;
  const nilaiUAS = 90;
  const batasLulus = 60;

  // --- Conditional Rendering ---
  const rataRata = (nilaiUTS + nilaiUAS) / 2;
  const lulus = rataRata >= batasLulus;

  // --- List Rendering ---
  const mahasiswa = [
    { id: 1, nama: "Delvia Thianica", nilai: 88 },
    { id: 2, nama: "Fatma Ranisha", nilai: 75 },
    { id: 3, nama: "Nazkiya Arbika", nilai: 92 },
    { id: 4, nama: "Akbar Ramadhan", nilai: 58 },
  ];

  const rataTampil = useHitungNaik(rataRata);
  const [refSegel, segelMuncul] = useMuncul(0.5);
  const [refDaftar, daftarMuncul] = useMuncul(0.2);

  return (
    <div className="lt-halaman">
      <style>{css}</style>

      {/* ============ Pita 1: judul + Expression ============ */}
      <div className="lt-pita lt-pita-1">
        <span className="lt-bulat" aria-hidden="true" />
        <span className="lt-titik lt-titik-1" aria-hidden="true" />
        <span className="lt-titik lt-titik-2" aria-hidden="true" />
        <span className="lt-titik lt-titik-3" aria-hidden="true" />

        <div className="lt-dalam">
          <header>
            <h1 className="lt-judul lt-tampil" aria-label={mataKuliah}>
              {mataKuliah.split(" ").map((kata) => (
                <span key={kata} className="lt-kata" aria-hidden="true">
                  {kata}
                </span>
              ))}
            </h1>
            <p className="lt-sub">
              <span className="lt-sks">{sks} SKS</span>
              Latihan JSX: lembar nilai
            </p>
          </header>

          {/* 1. Expressions */}
          <section className="lt-expr">
            <h2 className="lt-bagian-judul lt-tampil">Expression dalam JSX</h2>
            <div className="lt-hitung lt-tampil">
              <div className="lt-ubin lt-ubin-uts">
                <b>{nilaiUTS}</b>
                <small>Nilai UTS</small>
              </div>
              <span className="lt-op" aria-hidden="true">+</span>
              <div className="lt-ubin lt-ubin-uas">
                <b>{nilaiUAS}</b>
                <small>Nilai UAS</small>
              </div>
              <span className="lt-op" aria-hidden="true">÷ 2 =</span>

              <div
                className="lt-dial"
                role="img"
                aria-label={`Rata-rata ${rataRata.toFixed(1)} dari 100`}
              >
                <svg viewBox="0 0 220 220" aria-hidden="true">
                  <circle className="lt-dial-trek" cx="110" cy="110" r={JARI_DIAL} />
                  <circle
                    className="lt-dial-isi"
                    cx="110"
                    cy="110"
                    r={JARI_DIAL}
                    strokeDasharray={KELILING_DIAL}
                    strokeDashoffset={KELILING_DIAL * (1 - rataTampil / 100)}
                  />
                </svg>
                <div className="lt-dial-angka" aria-hidden="true">
                  <b>{rataTampil.toFixed(1)}</b>
                  <small>Rata-rata</small>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* ============ Pita 2: Conditional Rendering ============ */}
      <div className="lt-pita lt-pita-2">
        <div className="lt-dalam">
          <section>
            <h2 className="lt-bagian-judul lt-tampil">Conditional Rendering</h2>
            <div className="lt-putusan">
              <div className="lt-segel-wadah" ref={refSegel}>
                <div
                  className={`lt-segel ${segelMuncul ? "lt-segel-masuk" : ""}`}
                  aria-label={`Status: ${lulus ? "Lulus" : "Tidak lulus"}`}
                >
                  <svg viewBox="0 0 200 200" aria-hidden="true">
                    <polygon
                      points={TITIK_SEGEL}
                      fill={lulus ? "#3DDC97" : "#FF5C5C"}
                      stroke="#0B0F3B"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="70"
                      fill="none"
                      stroke="#0B0F3B"
                      strokeWidth="1.5"
                      strokeDasharray="3 4"
                    />
                  </svg>
                  <div className="lt-segel-isi lt-tampil">
                    <strong>
                      {(lulus ? "LULUS" : "TIDAK LULUS").split(" ").map((kata) => (
                        <span key={kata} style={{ margin: 0, fontSize: "inherit" }}>
                          {kata}
                        </span>
                      ))}
                    </strong>
                    <span>{mataKuliah}</span>
                  </div>
                </div>

                {rataRata >= 85 && segelMuncul && (
                  <div aria-hidden="true">
                    {KONFETI.map((gaya, i) => (
                      <i key={i} className="lt-konfeti" style={gaya} />
                    ))}
                  </div>
                )}
              </div>

              {rataRata >= 85 && (
                <p className="lt-selamat lt-tampil">
                  <span>Selamat! Anda mendapat nilai A.</span>
                </p>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* ============ Pita 3: List Rendering ============ */}
      <div className="lt-pita lt-pita-3">
        <div className="lt-dalam">
          <section>
            <h2 className="lt-bagian-judul lt-tampil">List Rendering</h2>
            <ol className="lt-daftar" ref={refDaftar}>
              {mahasiswa.map((mhs, i) => {
                const lolos = mhs.nilai >= batasLulus;
                return (
                  <li key={mhs.id} className="lt-baris">
                    <span className="lt-no lt-tampil">{mhs.id}</span>
                    <div>
                      <div className="lt-atas">
                        <span className={`lt-nama lt-tampil ${lolos ? "" : "lt-koreksi"}`}>
                          {mhs.nama}
                        </span>
                        <span className={`lt-pil ${lolos ? "lt-pil-ok" : "lt-pil-no"}`}>
                          {lolos ? "Lulus" : "Tidak Lulus"}
                        </span>
                      </div>
                      <div
                        className="lt-batang"
                        style={{ "--batas": `${batasLulus}%` }}
                        role="img"
                        aria-label={`Nilai ${mhs.nilai} dari 100`}
                      >
                        <span
                          className={`lt-bar ${lolos ? "lt-bar-ok" : "lt-bar-no"}`}
                          style={{ "--i": i, width: daftarMuncul ? `${mhs.nilai}%` : "0%" }}
                        >
                          {mhs.nilai}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="lt-catatan">
              Garis tebal pada batang menandai batas lulus, yaitu {batasLulus}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Latihan;
