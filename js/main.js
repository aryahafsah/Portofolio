/* ============================================================
   Portfolio — main.js
   i18n (EN/ID), typewriter, dynamic rendering, reveal, nav
   ============================================================ */

const translations = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.education": "Education",
    "nav.contact": "Contact",

    "hero.greeting": "Hello, I'm",
    "hero.tagline":
      "Results-driven Computer Science student building scalable web applications and delivering projects on time.",
    "hero.ctaWork": "View My Work",
    "hero.ctaCv": "Download CV",
    heroRoles: ["Laravel Developer", "Fullstack Developer", "Project Manager"],

    "about.title": "About Me",
    "about.body":
      "Results-driven Computer Science student with proven experience in Laravel development, project management, and team leadership. Skilled in building scalable web applications, leading cross-functional teams, and delivering projects on time. Passionate about system analysis, product development, and technology for social impact.",
    "about.fLocation": "Location:",
    "about.fEmail": "Email:",
    "about.fStudy": "Study:",
    "about.fStatus": "Status:",
    "about.vStudy": "Computer Science, UMB",
    "about.vStatus": "Open to Work",

    "skills.title": "Skills & Certifications",
    "skills.technical": "Technical Skills",
    "skills.soft": "Soft Skills",
    "skills.certs": "Certifications",
    technical: [
      "Laravel",
      "PHP",
      "SQL",
      "HTML",
      "Python",
      "C++",
      "Systems Analysis (UML)",
      "UI/UX Design",
      "Machine Learning",
    ],
    soft: [
      "Leadership",
      "Team Collaboration",
      "Critical Thinking",
      "Problem Solving",
    ],
    certs: ["Cisco CCNA (2023)", "Cisco Networking Basics (2024)"],

    "experience.title": "Work Experience",
    experience: [
      {
        company: "PT Winniecode Garuda Teknologi",
        role: "Fullstack Developer Intern",
        date: "Oct 2025 - Apr 2026",
        desc: "Built and maintained scalable web applications using Laravel. Integrated REST APIs and optimized backend performance. Collaborated with the UI/UX team to ensure a seamless user experience, and participated in code reviews.",
      },
      {
        company: "PAM JAYA",
        role: "Data Management Intern",
        date: "Oct 2025 - Dec 2025",
        desc: "Performed customer data migration from legacy systems to a new billing platform. Conducted data validation and quality checks, analyzed data anomalies, and maintained documentation including the Requirement Traceability Matrix (RTM).",
      },
      {
        company: "PT Gudha Pranahara Indonesia",
        role: "Project Manager Intern",
        date: "May 2025 - Sep 2025",
        desc: "Led a remote team of 5 interns and achieved 100% on-time project delivery. Managed timelines, goals, stakeholder communication, risk management, and project documentation.",
      },
      {
        company: "PT Winniecode Garuda Teknologi",
        role: "Laravel Developer Intern",
        date: "Mar 2025 - Jun 2025",
        desc: "Developed and maintained Laravel-based web modules and features. Wrote efficient SQL queries, improved database performance, and debugged issues reported during QA and user testing.",
      },
      {
        company: "PT Jaringan Cyrus Nusantara",
        role: "Event Coordinator",
        date: "Dec 2023 - Dec 2024",
        desc: "Led a team of 25 people across multiple events with 100% task completion. Conducted file validation and spot checks to ensure accuracy.",
      },
      {
        company: "PT PLN (Persero)",
        role: "Key Change Token Admin (Freelance)",
        date: "Dec 2022 - Dec 2023",
        desc: "Handled customer reports and created Key Change Token (KCT) codes. Ensured all complaints were resolved in a timely manner.",
      },
    ],

    "projects.title": "Featured Projects",
    projects: [
      {
        title: "Web-Based SPPG Mapping & Monitoring System",
        org: "Badan Gizi Nasional",
        desc: "Designed system use cases, activity and sequence diagrams. Developed the product UI/UX and built the system with PHP & Laravel, then deployed the production system online.",
        tags: ["Laravel", "PHP", "UI/UX", "Deployment"],
        link: "https://www.sismonbgn.com",
        linkText: "Live site",
      },
      {
        title: "Employee Activity Monitoring System",
        org: "Personal Project",
        desc: "Developed Laravel-based APIs to receive and store employee activity data automatically. Integrated Python scripts to capture device activity and built a real-time management dashboard.",
        tags: ["Laravel", "Python", "API", "Dashboard"],
        link: "",
        linkText: "",
      },
      {
        title: "Tactile Book with Audio Technology",
        org: "Budi Asih Foundation & UMB",
        desc: "QR-based learning book for inclusive education. Created 3D models, audio content and instructional videos, then built a website and Android app to display learning materials.",
        tags: ["Web", "Android", "3D", "Education"],
        link: "",
        linkText: "",
      },
      {
        title: "JogloEdu — School Information Website",
        org: "SDN 05 Joglo Pagi",
        desc: "Designed and structured the website for easy navigation and accessibility. Built pages for school profile, facilities, activities, and announcements.",
        tags: ["Web Design", "Information", "HTML"],
        link: "",
        linkText: "",
      },
    ],

    "education.title": "Education",
    education: [
      {
        school: "Mercu Buana University, Jakarta",
        degree: "Bachelor of Computer Science",
        date: "2022 - 2026",
        gpa: "GPA: 3.50 / 4.00",
      },
      {
        school: "Ma'had Buuts Islamiyyah, Cairo",
        degree: "Social Sciences Pathway (Al-Azhar University auspices)",
        date: "2019 - 2021",
        gpa: "",
      },
    ],

    "leadership.title": "Leadership & Organizations",
    leadership: [
      {
        role: "President",
        org: "Faculty Student Representative Council (Fasilkom), UMB",
        date: "2024 - 2025",
        desc: "Represented faculty interests and led student council initiatives.",
      },
      {
        role: "Vice President",
        org: "Informatics Engineering 2022, Mercu Buana",
        date: "2022 - 2026",
        desc: "Coordinated department-wide events and activities.",
      },
      {
        role: "Public Relations Member",
        org: "HIMTI UMB",
        date: "2023 - 2024",
        desc: "Managed communication and event promotion for the student association.",
      },
    ],

    "contact.title": "Get In Touch",
    "contact.body":
      "I'm currently open to internship, freelance, and collaboration opportunities. Feel free to reach out — I usually reply within a day.",
    "contact.email": "Email",
    "contact.linkedin": "LinkedIn",
    "contact.phone": "Phone",
    "footer.built": "Built with HTML, CSS & JavaScript",
  },

  id: {
    "nav.home": "Beranda",
    "nav.about": "Tentang",
    "nav.skills": "Keahlian",
    "nav.experience": "Pengalaman",
    "nav.projects": "Proyek",
    "nav.education": "Pendidikan",
    "nav.contact": "Kontak",

    "hero.greeting": "Halo, saya",
    "hero.tagline":
      "Mahasiswa Computer Science yang berorientasi hasil, membangun aplikasi web yang skalabel dan menyelesaikan proyek tepat waktu.",
    "hero.ctaWork": "Lihat Karya Saya",
    "hero.ctaCv": "Unduh CV",
    heroRoles: ["Laravel Developer", "Fullstack Developer", "Project Manager"],

    "about.title": "Tentang Saya",
    "about.body":
      "Mahasiswa Computer Science yang berorientasi hasil dengan pengalaman terbukti dalam pengembangan Laravel, manajemen proyek, dan kepemimpinan tim. Terampil membangun aplikasi web yang skalabel, memimpin tim lintas fungsi, dan mengantarkan proyek tepat waktu. Berpengalaman dalam analisis sistem, pengembangan produk, dan teknologi untuk dampak sosial.",
    "about.fLocation": "Lokasi:",
    "about.fEmail": "Email:",
    "about.fStudy": "Pendidikan:",
    "about.fStatus": "Status:",
    "about.vStudy": "Teknik Informatika, UMB",
    "about.vStatus": "Terbuka untuk Berkerja",

    "skills.title": "Keahlian & Sertifikasi",
    "skills.technical": "Keahlian Teknis",
    "skills.soft": "Soft Skills",
    "skills.certs": "Sertifikasi",
    technical: [
      "Laravel",
      "PHP",
      "SQL",
      "HTML",
      "Python",
      "C++",
      "Analisis Sistem (UML)",
      "UI/UX Design",
      "Machine Learning",
    ],
    soft: [
      "Leadership",
      "Kolaborasi Tim",
      "Critical Thinking",
      "Problem Solving",
    ],
    certs: ["Cisco CCNA (2023)", "Cisco Networking Basics (2024)"],

    "experience.title": "Pengalaman Kerja",
    experience: [
      {
        company: "PT Winniecode Garuda Teknologi",
        role: "Fullstack Developer Intern",
        date: "Okt 2025 - Apr 2026",
        desc: "Membangun dan memelihara aplikasi web yang skalabel menggunakan Laravel. Mengintegrasikan REST API dan mengoptimalkan performa backend. Berkolaborasi dengan tim UI/UX serta berpartisipasi dalam code review.",
      },
      {
        company: "PAM JAYA",
        role: "Data Management Intern",
        date: "Okt 2025 - Des 2025",
        desc: "Melakukan migrasi data pelanggan dari sistem lama ke platform billing baru. Melakukan validasi dan quality check data, menganalisis anomali data, serta menyusun dokumentasi termasuk Requirement Traceability Matrix (RTM).",
      },
      {
        company: "PT Gudha Pranahara Indonesia",
        role: "Project Manager Intern",
        date: "Mei 2025 - Sep 2025",
        desc: "Memimpin tim remote berisi 5 intern dengan 100% pengiriman proyek tepat waktu. Mengelola timeline, tujuan, komunikasi stakeholder, manajemen risiko, dan dokumentasi proyek.",
      },
      {
        company: "PT Winniecode Garuda Teknologi",
        role: "Laravel Developer Intern",
        date: "Mar 2025 - Jun 2025",
        desc: "Mengembangkan dan memelihara modul serta fitur web berbasis Laravel. Menulis query SQL yang efisien, meningkatkan performa database, dan memperbaiki bug dari QA serta user testing.",
      },
      {
        company: "PT Jaringan Cyrus Nusantara",
        role: "Event Coordinator",
        date: "Des 2023 - Des 2024",
        desc: "Memimpin tim berisi 25 orang di berbagai acara dengan 100% penyelesaian tugas. Melakukan validasi file dan spot check untuk memastikan akurasi.",
      },
      {
        company: "PT PLN (Persero)",
        role: "Key Change Token Admin (Freelance)",
        date: "Des 2022 - Des 2023",
        desc: "Menangani laporan pelanggan dan membuat kode Key Change Token (KCT). Memastikan semua keluhan diselesaikan tepat waktu.",
      },
    ],

    "projects.title": "Proyek Unggulan",
    projects: [
      {
        title: "Sistem Pemetaan & Monitoring SPPG Berbasis Web",
        org: "Badan Gizi Nasional",
        desc: "Mendesain use case, activity, dan sequence diagram sistem. Mengembangkan UI/UX produk dan membangun sistem dengan PHP & Laravel, lalu mendeploy sistem produksi secara online.",
        tags: ["Laravel", "PHP", "UI/UX", "Deployment"],
        link: "https://www.sismonbgn.com",
        linkText: "Lihat situs",
      },
      {
        title: "Sistem Monitoring Aktivitas Karyawan",
        org: "Proyek Pribadi",
        desc: "Mengembangkan API Laravel untuk menerima dan menyimpan data aktivitas karyawan secara otomatis. Mengintegrasikan script Python untuk menangkap aktivitas perangkat dan membangun dashboard manajemen real-time.",
        tags: ["Laravel", "Python", "API", "Dashboard"],
        link: "",
        linkText: "",
      },
      {
        title: "Buku Tactile dengan Audio Technology",
        org: "Budi Asih Foundation & UMB",
        desc: "Buku pembelajaran berbasis QR untuk pendidikan inklusif. Membuat model 3D, konten audio dan video instruksional, lalu membangun website dan aplikasi Android untuk menampilkan materi pembelajaran.",
        tags: ["Web", "Android", "3D", "Edukasi"],
        link: "",
        linkText: "",
      },
      {
        title: "JogloEdu — Website Informasi Sekolah",
        org: "SDN 05 Joglo Pagi",
        desc: "Mendesain dan menyusun website agar mudah dinavigasi dan diakses. Membangun halaman profil sekolah, fasilitas, kegiatan, dan pengumuman.",
        tags: ["Web Design", "Informasi", "HTML"],
        link: "",
        linkText: "",
      },
    ],

    "education.title": "Pendidikan",
    education: [
      {
        school: "Universitas Mercu Buana, Jakarta",
        degree: "Sarjana Computer Science",
        date: "2022 - 2026",
        gpa: "IPK: 3.50 / 4.00",
      },
      {
        school: "Ma'had Buuts Islamiyyah, Kairo",
        degree: "Program Sosial (di bawah Al-Azhar University)",
        date: "2019 - 2021",
        gpa: "",
      },
    ],

    "leadership.title": "Kepemimpinan & Organisasi",
    leadership: [
      {
        role: "Presiden",
        org: "Dewan Perwakilan Mahasiswa Fakultas,Fasilkom UMB",
        date: "2024 - 2025",
        desc: "Mewakili kepentingan fakultas dan memimpin inisiatif dewan mahasiswa.",
      },
      {
        role: "Wakil Presiden",
        org: "Teknik Informatika Angkatan 2022, Mercu Buana",
        date: "2022 - 2026",
        desc: "Mengoordinasikan kegiatan dan acara tingkat jurusan.",
      },
      {
        role: "Anggota Humas",
        org: "HIMTI UMB",
        date: "2023 - 2024",
        desc: "Mengelola komunikasi dan promosi acara untuk asosiasi mahasiswa.",
      },
    ],

    "contact.title": "Hubungi Saya",
    "contact.body":
      "Saya saat ini terbuka untuk peluang magang, freelance, dan kolaborasi. Jangan ragu untuk menghubungi — biasanya saya membalas dalam satu hari.",
    "contact.email": "Email",
    "contact.linkedin": "LinkedIn",
    "contact.phone": "Telepon",
    "footer.built": "Dibuat dengan HTML, CSS & JavaScript",
  },
};

let currentLang = "en";
let roles = translations.en.heroRoles;

/* ---------- Static text (data-i18n) ---------- */
function applyLang(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key]) el.textContent = t[key];
  });
  document.querySelectorAll(".lang-opt").forEach((opt) => {
    opt.classList.toggle("active", opt.dataset.lang === lang);
  });
  renderDynamic();
  restartTypewriter();
}

/* ---------- Dynamic content ---------- */
function renderDynamic() {
  const t = translations[currentLang];

  document.getElementById("technicalTags").innerHTML = t.technical
    .map((s) => `<span class="tag">${s}</span>`)
    .join("");
  document.getElementById("softTags").innerHTML = t.soft
    .map((s) => `<span class="tag">${s}</span>`)
    .join("");
  document.getElementById("certTags").innerHTML = t.certs
    .map((s) => `<span class="tag cert">${s}</span>`)
    .join("");

  document.getElementById("timeline").innerHTML = t.experience
    .map(
      (j) => `
      <div class="timeline-item reveal">
        <div class="timeline-role">${j.role}</div>
        <div class="timeline-company">${j.company}</div>
        <span class="timeline-date">${j.date}</span>
        <p class="timeline-desc">${j.desc}</p>
      </div>`,
    )
    .join("");

  document.getElementById("projectGrid").innerHTML = t.projects
    .map(
      (p) => `
      <article class="project-card reveal">
        ${p.org ? `<span class="project-org">${p.org}</span>` : ""}
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-tags">${p.tags.map((tg) => `<span>${tg}</span>`).join("")}</div>
        ${p.link ? `<a class="project-link" href="${p.link}" target="_blank" rel="noopener">${p.linkText} →</a>` : ""}
      </article>`,
    )
    .join("");

  document.getElementById("eduGrid").innerHTML = t.education
    .map(
      (e) => `
      <div class="edu-card reveal">
        <div class="edu-school">${e.school}</div>
        <div class="edu-degree">${e.degree}</div>
        <div class="edu-date">${e.date}${e.gpa ? ` · <span class="edu-gpa">${e.gpa}</span>` : ""}</div>
      </div>`,
    )
    .join("");

  document.getElementById("leadGrid").innerHTML = t.leadership
    .map(
      (l) => `
      <div class="lead-card reveal">
        <div class="lead-role">${l.role}</div>
        <div class="lead-org">${l.org}</div>
        <div class="lead-date">${l.date}</div>
        <p class="lead-desc">${l.desc}</p>
      </div>`,
    )
    .join("");

  observeReveals();
}

/* ---------- Typewriter ---------- */
let typeTimer = null;
function restartTypewriter() {
  if (typeTimer) clearInterval(typeTimer);
  roles = translations[currentLang].heroRoles;
  type(0, "", 0);
}
function type(roleIndex, current, charIndex) {
  const role = roles[roleIndex];
  const el = document.getElementById("typewriter");
  if (!el) return;
  if (charIndex <= role.length) {
    el.textContent = role.slice(0, charIndex);
    typeTimer = setTimeout(() => type(roleIndex, current, charIndex + 1), 60);
  } else {
    typeTimer = setTimeout(() => erase(roleIndex, role.length), 1500);
  }
}
function erase(roleIndex, charIndex) {
  const role = roles[roleIndex];
  const el = document.getElementById("typewriter");
  if (charIndex >= 0) {
    el.textContent = role.slice(0, charIndex);
    typeTimer = setTimeout(() => erase(roleIndex, charIndex - 1), 30);
  } else {
    const next = (roleIndex + 1) % roles.length;
    typeTimer = setTimeout(() => type(next, "", 0), 350);
  }
}

/* ---------- Reveal on scroll ---------- */
let observer = null;
function observeReveals() {
  if (observer) observer.disconnect();
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ---------- Navbar, mobile menu, active link ---------- */
function initNav() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  });

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  const sections = document.querySelectorAll("section[id]");
  const navAnchors = [...navLinks.querySelectorAll("a")];
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((a) =>
            a.classList.toggle(
              "active",
              a.getAttribute("href") === "#" + entry.target.id,
            ),
          );
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((s) => spy.observe(s));
}

/* ---------- Language toggle ---------- */
function initLangToggle() {
  document.getElementById("langToggle").addEventListener("click", () => {
    applyLang(currentLang === "en" ? "id" : "en");
  });
  document.getElementById("year").textContent = new Date().getFullYear();
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initLangToggle();
  initNav();
  applyLang(currentLang);
});
