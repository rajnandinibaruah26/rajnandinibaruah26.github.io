const DATA = {
  coursework: [
    "Data Structures & Algorithms", "Design & Analysis of Algorithms", "AI / Machine Learning",
    "Deep Learning", "Cloud Computing", "Information Systems & Security",
    "Software Engineering", "Web Development", "Operating Systems",
    "Computer Networks", "RDBMS", "Object-Oriented Programming"
  ],
  skills: [
    { category: "Languages", items: ["Python", "C", "C++", "Java", "SQL", "JavaScript", "HTML5", "CSS3"] },
    { category: "AI/ML & CV", items: ["Machine Learning", "Deep Learning", "NLP", "CNN-LSTM", "TF-IDF", "MLP", "OpenCV", "MediaPipe"] },
    { category: "Frameworks", items: ["FastAPI", "Flask", "LangGraph", "IBM Docling", "NumPy", "Pandas", "Scikit-learn", "Joblib", "SQLGlot"] },
    { category: "Databases & APIs", items: ["PostgreSQL", "pgvector", "MySQL", "RDBMS", "REST APIs", "Gemini API", "GitHub OAuth", "RAG", "Text-to-SQL"] },
    { category: "Tools", items: ["Git", "GitHub", "Docker Compose", "Langfuse", "Pytest", "VS Code", "Jupyter Notebook", "Google Colab", "MATLAB", "AutoCAD"] }
  ],
  projects: [
    {
      id: "hybrid-sql-rag",
      num: "01",
      area: "Agentic RAG & Observability",
      title: "Hybrid SQL + Document Assistant v2.0",
      subtitle: "Corporate Expense & Automated Receipt Auditor",
      summary: "Routes natural-language queries across SQL expense tables and policy PDFs, audits uploaded PDF/image receipts against INR spending rules, persists audit trails in PostgreSQL, and traces every step in Langfuse.",
      keyFact: "3-way query routing · IBM Docling PDF/receipt parsing · SQLGlot read-only guard · Langfuse tracing",
      stack: ["FastAPI", "PostgreSQL", "pgvector", "IBM Docling", "Gemini API", "SQLGlot", "Langfuse", "Docker Compose", "Pytest"],
      repo: "https://github.com/rajnandinibaruah26/hybrid-sql-rag#hybrid-sql--document-assistant-v20",
      highlights: [
        "Hybrid SQL + Policy RAG (POST /api/v1/query): Automatically routes prompts into sql_only, doc_only, or hybrid execution with SQLGlot read-only AST validation and page-level policy citations.",
        "Structure-Aware Ingestion & Receipt Auditing (POST /api/v1/ingest, /api/v1/audit-receipt, GET /api/v1/audits): Uses IBM Docling and Gemini to parse policy PDFs and .pdf/.png/.jpg/.webp receipts, check INR caps and role limits, flag violations, and persist records in PostgreSQL.",
        "End-to-End Observability & Evals: Instruments query routing, SQL generation, retrieval, and receipt auditing with Langfuse traces and latency tracking, backed by Docker Compose and Pytest evaluations."
      ]
    },
    {
      id: "readme-generator",
      num: "02",
      area: "Developer Tools & Web",
      title: "AI-Powered GitHub README Generator",
      subtitle: "Multi-Format Documentation App",
      summary: "Flask web app connected to GitHub OAuth and the Gemini API to browse public or private repos and export clean documentation.",
      keyFact: "Public & private repos · 4 export formats (MD, HTML, TXT, PDF)",
      stack: ["Flask", "Gemini API", "GitHub OAuth", "Python", "HTML5", "CSS3", "JavaScript"],
      repo: "https://github.com/rajnandinibaruah26/github-readme-generator",
      highlights: [
        "Automated structured README.md documentation across both public and private repositories via Flask, Gemini API, and GitHub OAuth.",
        "Expanded documentation portability across 4 export formats (Markdown, HTML, TXT, PDF) with a multi-format export pipeline.",
        "Improved documentation relevance across varied codebases with interactive repository browsing and custom AI instruction controls."
      ]
    },
    {
      id: "sign-language",
      num: "03",
      area: "Computer Vision & Accessibility",
      title: "Real-Time Sign Language Alphabet Translator",
      subtitle: "Webcam A–Z Fingerspelling & Live Video Call Captions",
      summary: "Tracks 21 wrist-normalized hand landmarks from live webcam video to classify A–Z fingerspelling, assemble words with hold-timer controls, speak offline via pyttsx3, and stream live captions into Google Meet, Zoom, and Teams.",
      keyFact: "21 wrist-normalized landmarks · OBS Virtual Camera call captions · Offline pyttsx3 TTS · Custom retraining",
      stack: ["Python", "OpenCV", "MediaPipe Tasks", "Scikit-learn", "MLP", "Joblib", "pyttsx3", "OBS Virtual Camera"],
      repo: "https://github.com/rajnandinibaruah26/sign-language-translator#real-time-sign-language-alphabet-translator",
      highlights: [
        "Real-Time Inference & Word Assembly: Tracks 21 hand landmarks via MediaPipe Tasks (HandLandmarker), normalizes coordinates relative to the wrist, classifies A–Z signs with a StandardScaler + MLPClassifier pipeline, and assembles words using a ~1.2s hold timer with offline pyttsx3 speech.",
        "Live Video Call Captions (Google Meet, Zoom & Teams): Outputs a dedicated Sign Language Call Feed window with semi-transparent subtitle overlays (plus S skeleton and B caption toggles) ready for OBS Studio Window Capture + Virtual Camera.",
        "Custom Retraining Pipeline: Includes collect_data.py (100-frame bursts per A–Z letter) and train_model.py to retrain and overwrite models/asl_classifier.pkl on new user data."
      ]
    }
  ],
  certifications: [
    { title: "Software Engineering: Modeling Software Systems using UML", org: "HKUST" },
    { title: "Relational Database Implementation and Applications", org: "Illinois Tech" },
    { title: "Python Data Structures", org: "University of Michigan" },
    { title: "Introduction to Front-End Development", org: "Meta" },
    { title: "Apply Front-End Web Development with HTML, CSS and JavaScript", org: "EDUCBA" }
  ]
};

const PROJECT_GRAPHICS = {
  "hybrid-sql-rag": `<svg width="86" height="48" viewBox="0 0 86 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="22" cy="13" rx="11" ry="4" stroke="#e889b2" stroke-width="1.2"/>
    <path d="M11 13V34C11 36.2 15.9 38 22 38C28.1 38 33 36.2 33 34V13" stroke="#e889b2" stroke-width="1.2"/>
    <path d="M11 23.5C11 25.7 15.9 27.5 22 27.5C28.1 27.5 33 25.7 33 23.5" stroke="#e889b2" stroke-opacity="0.55" stroke-width="1"/>
    <path d="M35 24H48" stroke="#8f828b" stroke-width="1" stroke-dasharray="2 2"/>
    <circle cx="57" cy="14" r="2.3" fill="#e889b2"/>
    <circle cx="71" cy="18" r="2" fill="#c7bbc3"/>
    <circle cx="59" cy="30" r="2" fill="#c7bbc3"/>
    <circle cx="74" cy="33" r="2.3" fill="#e889b2"/>
    <path d="M57 14L71 18L74 33L59 30L57 14Z" stroke="#e889b2" stroke-opacity="0.45" stroke-width="1"/>
    <path d="M57 14L74 33" stroke="#e889b2" stroke-opacity="0.3" stroke-width="1"/>
  </svg>`,
  "readme-generator": `<svg width="86" height="48" viewBox="0 0 86 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="8" width="28" height="32" rx="3" stroke="#c7bbc3" stroke-width="1.2"/>
    <line x1="20" y1="16" x2="36" y2="16" stroke="#e889b2" stroke-width="1.5"/>
    <line x1="20" y1="23" x2="33" y2="23" stroke="#8f828b" stroke-width="1.1"/>
    <line x1="20" y1="29" x2="35" y2="29" stroke="#8f828b" stroke-width="1.1"/>
    <path d="M44 24H55" stroke="#8f828b" stroke-width="1" stroke-dasharray="2 2"/>
    <path d="M60 12V36" stroke="#c7bbc3" stroke-width="1.2"/>
    <path d="M60 20C60 20 71 20 71 14" stroke="#e889b2" stroke-width="1.2"/>
    <circle cx="60" cy="12" r="2.3" fill="#e889b2"/>
    <circle cx="71" cy="14" r="2.3" fill="#e889b2"/>
    <circle cx="60" cy="36" r="2.3" fill="#c7bbc3"/>
  </svg>`,
  "sign-language": `<svg width="86" height="48" viewBox="0 0 86 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="43" cy="37" r="2.6" fill="#e889b2"/>
    <path d="M43 37L27 25L20 17" stroke="#c7bbc3" stroke-width="1"/>
    <path d="M43 37L34 21L32 10" stroke="#e889b2" stroke-opacity="0.7" stroke-width="1"/>
    <path d="M43 37L43 19L43 7" stroke="#e889b2" stroke-opacity="0.8" stroke-width="1"/>
    <path d="M43 37L52 20L55 10" stroke="#e889b2" stroke-opacity="0.7" stroke-width="1"/>
    <path d="M43 37L60 24L66 15" stroke="#c7bbc3" stroke-width="1"/>
    <circle cx="27" cy="25" r="1.8" fill="#c7bbc3"/><circle cx="20" cy="17" r="2" fill="#e889b2"/>
    <circle cx="34" cy="21" r="1.8" fill="#c7bbc3"/><circle cx="32" cy="10" r="2" fill="#e889b2"/>
    <circle cx="43" cy="19" r="1.8" fill="#c7bbc3"/><circle cx="43" cy="7" r="2" fill="#e889b2"/>
    <circle cx="52" cy="20" r="1.8" fill="#c7bbc3"/><circle cx="55" cy="10" r="2" fill="#e889b2"/>
    <circle cx="60" cy="24" r="1.8" fill="#c7bbc3"/><circle cx="66" cy="15" r="2" fill="#e889b2"/>
  </svg>`
};

const state = { skillFilter: "All" };

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast("Copied to clipboard")).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); showToast("Copied to clipboard"); } catch (e) {}
  document.body.removeChild(ta);
}

function renderWork() {
  document.getElementById("workList").innerHTML = DATA.projects.map(p => `
    <article class="work-row py-7 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-lg">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        <div class="md:col-span-3 space-y-3">
          <div class="font-mono-clean text-[12px] text-[var(--accent)]">${p.num} · ${p.area}</div>
          <div class="proj-graphic" aria-hidden="true">${PROJECT_GRAPHICS[p.id] || ""}</div>
          <div class="flex items-center gap-3 text-[12.5px]">
            <button data-open-project="${p.id}" class="font-medium text-[var(--ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--accent)] hover:text-[var(--accent)] transition">
              Details
            </button>
            <a href="${p.repo}" target="_blank" rel="noreferrer" class="text-[var(--ink-muted)] hover:text-[var(--accent)] transition">
              GitHub &#8599;&#xFE0E;
            </a>
          </div>
        </div>
        <div class="md:col-span-9 space-y-2.5">
          <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 class="text-[19px] font-semibold text-[var(--ink)] tracking-tight">${p.title}</h3>
            <span class="text-[13px] text-[var(--ink-muted)]">${p.subtitle}</span>
          </div>
          <p class="text-[14.5px] text-[var(--ink-secondary)] leading-relaxed">${p.summary}</p>
          <div class="font-mono-clean text-[12px] text-[var(--ink)] pt-0.5">${p.keyFact}</div>
          <div class="flex flex-wrap gap-x-3 gap-y-1 pt-1 font-mono-clean text-[11.5px] text-[var(--ink-muted)]">
            ${p.stack.map(t => `<span>${t}</span>`).join("<span>·</span>")}
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

function renderSkills() {
  const cats = ["All", ...DATA.skills.map(s => s.category)];
  document.getElementById("skillFilters").innerHTML = cats.map(c => `
    <button data-skill-filter="${c}" class="filter-tab ${state.skillFilter === c ? "active" : ""}">${c}</button>
  `).join("");

  const rows = state.skillFilter === "All"
    ? DATA.skills
    : DATA.skills.filter(s => s.category === state.skillFilter);

  document.getElementById("skillsTable").innerHTML = rows.map(r => `
    <div class="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
      <div class="sm:col-span-3 font-mono-clean text-[12px] text-[var(--ink-muted)]">${r.category}</div>
      <div class="sm:col-span-9 text-[14.5px] text-[var(--ink)] leading-relaxed">${r.items.join(", ")}</div>
    </div>
  `).join("");
}

function renderMarquee() {
  const row1Items = ["Python", "FastAPI", "Flask", "LangGraph", "PostgreSQL", "pgvector", "IBM Docling", "SQLGlot", "Langfuse", "Gemini API"];
  const row2Items = ["OpenCV", "MediaPipe", "Scikit-learn", "CNN-LSTM", "Grad-CAM", "Docker Compose", "Pytest", "JavaScript", "C++", "Git & GitHub"];
  const makePills = (arr) => [...arr, ...arr].map(t =>
    `<span class="font-mono-clean text-[11.5px] px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] whitespace-nowrap">${t}</span>`
  ).join("");
  document.getElementById("marqueeRow1").innerHTML = makePills(row1Items);
  document.getElementById("marqueeRow2").innerHTML = makePills(row2Items);
}

function renderCourseworkAndCerts() {
  document.getElementById("courseworkText").textContent = DATA.coursework.join(" · ");
  document.getElementById("certList").innerHTML = DATA.certifications.map(c => `
    <li class="py-3.5">
      <div class="font-medium text-[var(--ink)] leading-snug">${c.title}</div>
      <div class="font-mono-clean text-[11.5px] text-[var(--ink-muted)] mt-1">${c.org}</div>
    </li>
  `).join("");
}

function initMotionAndInteractions() {
  const flipCard = document.getElementById("heroFlipCard");
  const cardBackHint = document.getElementById("cardBackHint");
  const toggleCardLock = () => {
    const locked = flipCard.classList.toggle("locked-back");
    if (cardBackHint) cardBackHint.textContent = locked ? "Click to resume" : "Click to pause";
  };
  if (flipCard) {
    flipCard.addEventListener("click", (e) => {
      if (e.target.closest("[data-copy]")) return;
      toggleCardLock();
    });
    flipCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCardLock();
      }
    });
  }

  document.getElementById("workList").addEventListener("mousemove", (e) => {
    const row = e.target.closest(".work-row");
    if (!row) return;
    const r = row.getBoundingClientRect();
    row.style.setProperty("--mx", `${e.clientX - r.left}px`);
    row.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  const progressBar = document.getElementById("scrollProgress");
  const sections = ["work", "research", "skills", "experience", "contact"]
    .map(id => document.getElementById(id)).filter(Boolean);
  const navLinks = document.querySelectorAll(".nav-link");

  const onScroll = () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;

    let current = "";
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 160) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("data-nav") === current);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const revealEls = document.querySelectorAll(".reveal-el");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(el => obs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("in-view"));
  }
}

function openProjectModal(id) {
  const p = DATA.projects.find(x => x.id === id);
  if (!p) return;
  document.getElementById("modalBody").innerHTML = `
    <div class="space-y-5">
      <div>
        <div class="font-mono-clean text-[11.5px] uppercase tracking-wider text-[var(--accent)]">${p.num} · ${p.area}</div>
        <h3 id="modalTitle" class="font-serif-display text-3xl text-[var(--ink)] mt-1">${p.title}</h3>
        <p class="text-[13.5px] text-[var(--ink-muted)]">${p.subtitle}</p>
      </div>
      <div class="px-4 py-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)] font-mono-clean text-[12px] text-[var(--ink)]">
        ${p.keyFact}
      </div>
      <div>
        <div class="font-mono-clean text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-2">What was built</div>
        <ul class="space-y-2.5 text-[14px] text-[var(--ink-secondary)] leading-relaxed list-disc pl-5">
          ${p.highlights.map(h => `<li>${h}</li>`).join("")}
        </ul>
      </div>
      <div class="pt-4 border-t hairline flex flex-wrap items-center justify-between gap-3">
        <div class="font-mono-clean text-[11.5px] text-[var(--ink-muted)]">${p.stack.join(" · ")}</div>
        <a href="${p.repo}" target="_blank" rel="noreferrer" class="px-4 py-2 rounded-md text-[13px] font-medium bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 transition">
          View on GitHub &#8599;&#xFE0E;
        </a>
      </div>
    </div>
  `;
  document.getElementById("projectModal").classList.remove("hidden");
}

const CMD_ITEMS = [
  { label: "Selected Work", hint: "#work", run: () => document.getElementById("work").scrollIntoView({ behavior: "smooth" }) },
  { label: "Accepted IEEE Research", hint: "#research", run: () => document.getElementById("research").scrollIntoView({ behavior: "smooth" }) },
  { label: "Technical Stack & Coursework", hint: "#skills", run: () => document.getElementById("skills").scrollIntoView({ behavior: "smooth" }) },
  { label: "Campus Leadership & Certifications", hint: "#experience", run: () => document.getElementById("experience").scrollIntoView({ behavior: "smooth" }) },
  { label: "Contact", hint: "#contact", run: () => document.getElementById("contact").scrollIntoView({ behavior: "smooth" }) },
  { label: "Open Résumé", hint: "Modal", run: () => document.getElementById("resumeModal").classList.remove("hidden") }
];

function renderCmd(filter) {
  const q = (filter || "").trim().toLowerCase();
  const matches = CMD_ITEMS.filter(i => (i.label + " " + i.hint).toLowerCase().includes(q));
  const box = document.getElementById("cmdList");
  box.innerHTML = matches.map((m, idx) => `
    <button data-cmd="${idx}" class="w-full flex items-center justify-between px-3 py-2 rounded-md text-[13.5px] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)] transition">
      <span>${m.label}</span>
      <span class="font-mono-clean text-[11px] text-[var(--ink-muted)]">${m.hint}</span>
    </button>
  `).join("") || `<div class="p-3 text-[13px] text-[var(--ink-muted)]">No matching items.</div>`;
  box.querySelectorAll("[data-cmd]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.getElementById("cmdModal").classList.add("hidden");
      matches[Number(btn.getAttribute("data-cmd"))].run();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderWork();
  renderSkills();
  renderMarquee();
  renderCourseworkAndCerts();
  initMotionAndInteractions();

  const mobileMenu = document.getElementById("mobileMenu");
  document.getElementById("mobileMenuBtn").addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
  mobileMenu.querySelectorAll("a, button").forEach(el => el.addEventListener("click", () => mobileMenu.classList.add("hidden")));

  const openResume = () => document.getElementById("resumeModal").classList.remove("hidden");
  document.getElementById("openResumeBtn").addEventListener("click", openResume);
  document.getElementById("heroResumeBtn").addEventListener("click", openResume);
  document.getElementById("mobileResumeBtn").addEventListener("click", openResume);
  document.getElementById("closeResumeModal").addEventListener("click", () => document.getElementById("resumeModal").classList.add("hidden"));
  document.getElementById("copyEmailResume").addEventListener("click", () => copyText("rajnandinibaruah26@gmail.com"));

  document.getElementById("closeProjectModal").addEventListener("click", () => document.getElementById("projectModal").classList.add("hidden"));

  const openCmd = () => {
    document.getElementById("cmdModal").classList.remove("hidden");
    const inp = document.getElementById("cmdInput");
    inp.value = "";
    renderCmd("");
    setTimeout(() => inp.focus(), 25);
  };
  document.getElementById("openCmdBtn").addEventListener("click", openCmd);
  document.getElementById("closeCmdModal").addEventListener("click", () => document.getElementById("cmdModal").classList.add("hidden"));
  document.getElementById("cmdInput").addEventListener("input", e => renderCmd(e.target.value));

  ["projectModal", "resumeModal", "cmdModal"].forEach(id => {
    document.getElementById(id).addEventListener("click", e => {
      if (e.target.id === id) e.target.classList.add("hidden");
    });
  });

  document.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCmd();
    } else if (e.key === "Escape") {
      ["projectModal", "resumeModal", "cmdModal"].forEach(id => document.getElementById(id).classList.add("hidden"));
    }
  });

  document.addEventListener("click", e => {
    const projBtn = e.target.closest("[data-open-project]");
    if (projBtn) openProjectModal(projBtn.getAttribute("data-open-project"));

    const filterBtn = e.target.closest("[data-skill-filter]");
    if (filterBtn) {
      state.skillFilter = filterBtn.getAttribute("data-skill-filter");
      renderSkills();
    }

    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) copyText(copyBtn.getAttribute("data-copy"));
  });

  document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const email = document.getElementById("cEmail").value.trim();
    const subject = document.getElementById("cSubject").value.trim() || "Hello from your portfolio";
    const msg = document.getElementById("cMessage").value.trim();
    if (!name || !email || !msg) return;
    const mailto = `mailto:rajnandinibaruah26@gmail.com?subject=${encodeURIComponent(subject + " — " + name)}&body=${encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")")}`;
    window.open(mailto, "_blank", "noopener,noreferrer");
    showToast("Email draft opened.");
    e.target.reset();
  });
});