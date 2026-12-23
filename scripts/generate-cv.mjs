// Generates public/cv/*.pdf from the content below with headless Chrome.
// Usage: node scripts/generate-cv.mjs   (set CHROME_PATH if Chrome is not found)
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const outputDir = resolve(dirname(fileURLToPath(import.meta.url)), "../public/cv");

const contact = {
  name: "Muhammad Daffa' Ayyasy",
  role: "Software Engineer",
  details: ["Karawang, Indonesia", "+62 821-3450-1114", "mayyas.md4@gmail.com"],
  links: [
    ["daffaayyasy.online", "https://www.daffaayyasy.online/"],
    ["LinkedIn", "https://www.linkedin.com/in/muhammad-daffa-ayyasy-a72b86329/"],
    ["github.com/Zankimen", "https://github.com/Zankimen"],
  ],
};

const id = {
  lang: "id",
  file: "daffa-ayyasy-cv-id.pdf",
  headings: ["Ringkasan", "Keahlian Teknis", "Pengalaman Kerja", "Proyek", "Pendidikan", "Sertifikasi"],
  summary:
    "Software Engineer lulusan S1 Informatika yang membangun aplikasi web full-stack dengan NestJS, Next.js, dan PostgreSQL. Saat ini mengembangkan sistem internal di perusahaan manufaktur komponen otomotif, dari desain alur dan database sampai production. Berpengalaman juga dengan Laravel, Node.js, dan layanan cloud, serta tertarik pada back-end engineering dan AI.",
  skills: [
    ["Bahasa & Framework", "TypeScript, JavaScript, PHP, Python, NestJS, Next.js, React, Node.js, Laravel, Inertia.js, Hapi.js"],
    ["Database & Cloud", "PostgreSQL, MySQL, Prisma, Google Cloud Platform, Docker"],
    ["AI & Machine Learning", "PyTorch, TensorFlow, Transformers, Optuna"],
    ["Arsitektur & Tools", "RESTful API Design, Monorepo (Turborepo, pnpm), Git, Zod, Tailwind CSS, Jest"],
  ],
  experience: [
    {
      title: "Full-Stack Developer (Magang)",
      place: "PT G-TEKT Indonesia Manufacturing · Karawang, Jawa Barat",
      period: "Sep 2026 — Mar 2027 (berlangsung)",
      intro: "Mengembangkan modul platform digital transformation internal lintas departemen (monorepo NestJS dan Next.js).",
      points: [
        "Membangun modul Internal Audit bersama atasan untuk IATF 16949, ISO 14001, dan ISO 45001, dari desain alur dan database sampai production dalam ±4 minggu coding, menggantikan audit berbasis Excel dan kertas.",
        "Merancang alur approval lima tahap untuk temuan audit dengan pengembalian per item, lalu mendampingi pengguna di lokasi selama lima hari audit internal.",
        "Memindahkan arsip audit lama ke sistem lewat skrip, setelah gladi rilis di salinan database production.",
        "Mengembangkan master data modul pengecekan kualitas sebelum pengiriman (belum rilis): backend, layar, dan impor Excel.",
        "Memperbaiki masalah production pada hari yang sama, menulis unit test aturan bisnis, dan menyempurnakan modul lain, termasuk reset password oleh Admin dan navigasi bersama.",
      ],
    },
    {
      title: "Back End Developer",
      place: "Indarchi Architect Team — PT Indarchi Vastu Buana · Klaten, Jawa Tengah",
      period: "Sep — Des 2025",
      intro: "Mengembangkan fitur manajemen pekerja pada sistem manajemen proyek modular (Laravel, React, Inertia.js).",
      points: [
        "Membangun alur CRUD, penugasan pekerja ke proyek, serta pengelolaan role dan posisi pekerja pada setiap proyek.",
        "Mengimplementasikan presensi pekerja yang terhubung dengan halaman detail proyek, termasuk unggah foto profil pekerja.",
        "Menerapkan Repository Pattern, Service Layer, dan validasi Form Request untuk memisahkan logika bisnis dan validasi input.",
      ],
    },
    {
      title: "Back-End Cohort — Capstone Project HealLink",
      place: "Bangkit Academy led by Google, Tokopedia, Gojek & Traveloka · Jarak jauh",
      period: "Sep 2024 — Jan 2025",
      points: [
        "Membangun RESTful API registrasi dan login dengan perlindungan password bcrypt untuk aplikasi prediksi kesehatan.",
        "Mengintegrasikan inference model TensorFlow.js ke API dan menyimpan riwayat prediksi di Google Cloud Firestore.",
        "Melakukan containerization dan deployment layanan back-end menggunakan Docker di Google Cloud Platform.",
      ],
    },
  ],
  projects: [
    {
      title: "Peringkasan Abstraktif Ulasan Film",
      place: "Tugas Akhir · NLP · Python, PyTorch, Transformers, T5, BART, Optuna",
      points: [
        "Merancang preprocessing dan validasi dataset: pengelompokan lima ulasan dan split sentimen yang seimbang.",
        "Melakukan fine-tuning T5-Base dan baseline BART-Base, optimasi dengan Optuna TPE, serta evaluasi ROUGE dan METEOR.",
      ],
    },
    {
      title: "BookIt Event Ticketing Platform",
      place: "Proyek · Aplikasi Web Full-Stack · Next.js, TypeScript, Prisma, PostgreSQL, Midtrans, Docker",
      points: [
        "Mengerjakan dashboard organizer, halaman laporan, navigasi, dan alur akun customer pada aplikasi Next.js.",
        "Bekerja pada route API autentikasi, event, order, dan verifikasi tiket, serta alur pembayaran Midtrans dan tiket QR.",
      ],
    },
    {
      title: "Sistem Rekomendasi Obat Teman Klinik",
      place: "Proyek · Semantic Web · Python, Flask, SPARQL, Apache Jena Fuseki, RDF / OWL",
      points: [
        "Menyempurnakan antarmuka Flask, knowledge graph RDF/OWL, dan rekomendasi SPARQL dengan filter kontraindikasi dan alergi.",
      ],
    },
  ],
  education: { title: "S1 Informatika", place: "Universitas Sebelas Maret · Surakarta, Indonesia · IPK: 3,55/4,00", period: "Agt 2022 — Jul 2026" },
  certifications: [
    "Learn Machine Learning Implementation with Google Cloud · Dicoding / Google Cloud",
    "Becoming a Google Cloud Engineer · Dicoding / Bangkit Academy",
  ],
};

const en = {
  lang: "en",
  file: "daffa-ayyasy-cv-en.pdf",
  headings: ["Summary", "Technical Skills", "Work Experience", "Projects", "Education", "Certifications"],
  summary:
    "Software Engineer and Informatics graduate building full-stack web applications with NestJS, Next.js, and PostgreSQL. Currently developing internal systems at an automotive parts manufacturer, from workflow and database design to production use. Also experienced with Laravel, Node.js, and cloud services, with a strong interest in backend engineering and AI.",
  skills: [
    ["Languages & Frameworks", id.skills[0][1]],
    ["Databases & Cloud", id.skills[1][1]],
    ["AI & Machine Learning", id.skills[2][1]],
    ["Architecture & Tools", id.skills[3][1]],
  ],
  experience: [
    {
      title: "Full-Stack Developer Intern",
      place: "PT G-TEKT Indonesia Manufacturing · Karawang, West Java",
      period: "Sep 2026 — Mar 2027 (ongoing)",
      intro: "Developing modules for the company's internal digital transformation platform, a NestJS and Next.js monorepo used across departments.",
      points: [
        "Built the Internal Audit module with my supervisor for IATF 16949, ISO 14001, and ISO 45001, from workflow and database design to production in about four weeks of coding, replacing Excel- and paper-based audits.",
        "Designed a five-stage approval workflow for audit findings with per-item returns, then supported users on site during a five-day internal audit.",
        "Migrated historical audit archives into the system with scripts, after rehearsing the release on a copy of the production database.",
        "Developing master data for a pre-delivery quality inspection module (not yet released): backend, screens, and Excel import.",
        "Fixed production issues on the same day, wrote unit tests for business rules, and improved other modules, including password reset for administrators and shared navigation.",
      ],
    },
    {
      title: "Back End Developer",
      place: "Indarchi Architect Team — PT Indarchi Vastu Buana · Klaten, Central Java",
      period: "Sep — Dec 2025",
      intro: "Built worker-management features for a modular Laravel project-management system with a React and Inertia.js frontend.",
      points: [
        "Developed CRUD workflows, worker-to-project assignments, and project-specific worker roles and positions.",
        "Implemented worker attendance connected to project-detail pages, including worker profile photo upload.",
        "Applied Repository Pattern, Service Layer, and Form Request validation to separate business logic and input validation.",
      ],
    },
    {
      title: "Back-End Cohort — HealLink Capstone Project",
      place: "Bangkit Academy led by Google, Tokopedia, Gojek & Traveloka · Remote",
      period: "Sep 2024 — Jan 2025",
      points: [
        "Built RESTful registration and login APIs with bcrypt-based password protection for a health-prediction application.",
        "Integrated TensorFlow.js model inference into the API and stored prediction history in Google Cloud Firestore.",
        "Containerized and deployed the backend service with Docker on Google Cloud Platform.",
      ],
    },
  ],
  projects: [
    {
      title: "Abstractive Film Review Summarization",
      place: "Undergraduate Thesis · NLP · Python, PyTorch, Transformers, T5, BART, Optuna",
      points: [
        "Designed preprocessing and dataset validation that group five reviews and produce balanced sentiment splits.",
        "Fine-tuned T5-Base and a BART-Base baseline, tuned hyperparameters with Optuna TPE, and evaluated with ROUGE and METEOR.",
      ],
    },
    {
      title: "BookIt Event Ticketing Platform",
      place: "University Project · Full-Stack Web Application · Next.js, TypeScript, Prisma, PostgreSQL, Midtrans, Docker",
      points: [
        "Worked on the organizer dashboard, reporting page, navigation, and customer account flow of the Next.js application.",
        "Worked across API routes for authentication, events, orders, and ticket verification, plus Midtrans payment and QR ticket flows.",
      ],
    },
    {
      title: "Teman Klinik Medicine Recommendation System",
      place: "University Project · Semantic Web · Python, Flask, SPARQL, Apache Jena Fuseki, RDF / OWL",
      points: [
        "Refined the Flask interface, RDF/OWL knowledge graph, and SPARQL recommendations with contraindication and allergy filtering.",
      ],
    },
  ],
  education: { title: "Bachelor of Informatics", place: "Universitas Sebelas Maret · Surakarta, Indonesia · GPA: 3.55/4.00", period: "Aug 2022 — Jul 2026" },
  certifications: id.certifications,
};

const esc = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const heading = (value) => `<h2>${esc(value)}</h2>`;
const entry = ({ title, place, period = "", intro, points = [] }) => `<section>
  <div class="row"><h3>${esc(title)}</h3><span>${esc(period)}</span></div>
  <p class="place">${esc(place)}</p>
  ${intro ? `<p>${esc(intro)}</p>` : ""}
  ${points.length ? `<ul>${points.map((point) => `<li>${esc(point)}</li>`).join("")}</ul>` : ""}
</section>`;

const render = (cv) => `<!doctype html><html lang="${cv.lang}"><head><meta charset="utf-8">
<title>${esc(contact.name)} — CV</title><style>
@page { size: A4; margin: 9mm 15mm 8mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { color: #262626; font: 9.35pt/1.235 Calibri, Carlito, Arial, sans-serif; }
header { text-align: center; }
h1 { color: #1f3864; font-size: 17pt; line-height: 1.15; }
header .role { color: #595959; font-size: 11pt; }
a { color: #0563c1; }
h2 { margin: 4.5pt 0 2.5pt; padding: 1.2pt 1pt; border: solid #1f3864; border-width: 1pt 0; color: #1f3864; font-size: 9.8pt; text-transform: uppercase; }
h3 { font-size: 10pt; }
section { break-inside: avoid; margin-bottom: 2.6pt; }
.row { display: flex; align-items: baseline; justify-content: space-between; gap: 12pt; }
.row span, .place { color: #595959; font-style: italic; }
.row span { white-space: nowrap; }
ul { padding-left: 15pt; }
li { padding-left: 2pt; }
</style></head><body>
<header><h1>${esc(contact.name)}</h1><p class="role">${esc(contact.role)}</p>
<p>${contact.details.map(esc).join(" · ")}</p>
<p>${contact.links.map(([label, href]) => `<a href="${href}">${esc(label)}</a>`).join(" · ")}</p></header>
${heading(cv.headings[0])}<p>${esc(cv.summary)}</p>
${heading(cv.headings[1])}${cv.skills.map(([label, items]) => `<p><b>${esc(label)}:</b> ${esc(items)}</p>`).join("")}
${heading(cv.headings[2])}${cv.experience.map(entry).join("")}
${heading(cv.headings[3])}${cv.projects.map(entry).join("")}
${heading(cv.headings[4])}${entry(cv.education)}
${heading(cv.headings[5])}<ul>${cv.certifications.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
</body></html>`;

const chrome = [
  process.env.CHROME_PATH,
  `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((path) => path && existsSync(path));
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH.");

const workDir = mkdtempSync(join(tmpdir(), "cv-"));
try {
  for (const cv of [id, en]) {
    const source = join(workDir, `${cv.lang}.html`);
    writeFileSync(source, render(cv));
    execFileSync(chrome, [
      "--headless=new", "--disable-gpu", "--no-first-run", "--no-pdf-header-footer",
      `--user-data-dir=${join(workDir, "profile")}`,
      `--print-to-pdf=${join(outputDir, cv.file)}`,
      pathToFileURL(source).href,
    ], { stdio: "ignore", timeout: 60_000 });
    console.log(`Generated ${cv.file}`);
  }
} finally {
  rmSync(workDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
