/**
 * Daftar proyek terpilih yang sudah selesai.
 * Untuk menambah proyek baru, cukup tambahkan objek baru ke dalam array PROJECTS_DATA di bawah ini.
 */
const PROJECTS_DATA = [
  {
    id: "media-hub-downloader",
    title: "MediaHub",
    subtitle: "media-hub-downloader · Solo Project",
    category: "Web App",
    description:
      "Aplikasi web pengunduh media lintas platform untuk TikTok, Instagram, dan Threads dengan antarmuka bersih, deteksi tautan otomatis, dan dukungan pratinjau cepat tanpa perlu login.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    videoSrc: "",
    posterSrc: "assets/projects/mediahub-poster.webp",
    liveUrl: "https://media-hub-downloader-three.vercel.app/",
    repoUrl: "https://github.com/Furfur23/media-hub-downloader",
  },
  {
    id: "satujarak",
    title: "SatuJarak",
    subtitle: "Portal Layanan Desa Jarak · Project Manager & Contributor",
    category: "Team Project",
    description:
      "Portal terpadu layanan publik dan potensi Desa Jarak (Kabupaten Kediri). Berperan sebagai Project Manager yang mengelola pembagian tugas melalui GitHub Issues/Projects, serta berkontribusi merapikan antarmuka pengguna, responsivitas tampilan admin, dan penyempurnaan alur fitur.",
    techStack: ["Laravel", "Tailwind CSS", "Supabase", "JavaScript"],
    videoSrc: "",
    posterSrc: "assets/projects/satujarak-poster.png",
    liveUrl: "https://satujarak.vercel.app/",
    repoUrl: "https://github.com/Furfur23/SatuJarak",
  },
];

/**
 * Merender kartu proyek secara modular ke #projects-grid
 */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  if (PROJECTS_DATA.length === 1) {
    grid.className = "grid grid-cols-1 max-w-3xl mx-auto gap-8";
  } else {
    grid.className = "grid grid-cols-1 md:grid-cols-2 gap-8";
  }

  grid.innerHTML = PROJECTS_DATA.map((project, index) => {
    const delay = (index % 2) * 100 + 100;
    const techBadges = project.techStack
      .map(
        (tech) =>
          `<span class="text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200/80">${tech}</span>`
      )
      .join("");

    const mediaContent = project.videoSrc
      ? `
        <video
          autoplay
          loop
          muted
          playsinline
          preload="metadata"
          poster="${project.posterSrc || ""}"
          aria-label="Pratinjau video aplikasi ${project.title}"
        >
          <source src="${project.videoSrc}" type="video/mp4" />
          ${
            project.posterSrc
              ? `<img src="${project.posterSrc}" alt="Tangkapan layar ${project.title}" loading="lazy" />`
              : ""
          }
        </video>
      `
      : `
        <img
          src="${project.posterSrc}"
          alt="Tangkapan layar ${project.title}"
          loading="lazy"
        />
      `;

    const liveButton = project.liveUrl
      ? `
        <a
          href="${project.liveUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-600 text-white text-sm font-medium rounded-full hover:bg-brand-900 transition-colors"
        >
          <span>Live Demo</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 3h7m0 0v7m0-7L10 14"></path>
          </svg>
        </a>
      `
      : "";

    const repoButton = project.repoUrl
      ? `
        <a
          href="${project.repoUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-800 text-sm font-medium rounded-full hover:bg-slate-200 transition-colors"
        >
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path>
          </svg>
          <span>GitHub</span>
        </a>
      `
      : "";

    return `
      <article
        class="project-card bg-white p-5 md:p-6 rounded-3xl shadow-sm hover:shadow-xl border border-slate-100 flex flex-col justify-between"
        data-aos="zoom-in"
        data-aos-delay="${delay}"
      >
        <div>
          <div class="project-media-wrapper mb-6 border border-slate-200/70">
            ${mediaContent}
          </div>

          <div class="flex flex-wrap justify-between items-start gap-2 mb-3">
            <div>
              <h3 class="text-2xl font-semibold text-slate-900">
                ${project.title}
              </h3>
              <p class="text-xs font-mono text-slate-400 mt-0.5">${project.subtitle}</p>
            </div>
            <span class="text-xs font-semibold bg-brand-50 text-brand-600 px-3.5 py-1.5 rounded-full">
              ${project.category}
            </span>
          </div>

          <p class="text-slate-600 text-sm leading-relaxed mb-5">
            ${project.description}
          </p>
        </div>

        <div class="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex flex-wrap gap-2">
            ${techBadges}
          </div>
          <div class="flex items-center gap-2.5 shrink-0">
            ${liveButton}
            ${repoButton}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/**
 * Efek shadow navbar saat scroll dengan requestAnimationFrame
 */
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 40) {
            navbar.classList.add("shadow-md", "bg-white/90");
          } else {
            navbar.classList.remove("shadow-md", "bg-white/90");
          }
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  initNavbarScroll();

  if (typeof AOS !== "undefined") {
    AOS.init({
      once: true,
      offset: 80,
      duration: 800,
      easing: "ease-out-cubic",
    });
  }
});
