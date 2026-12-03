const sourceProfile = window.PORTFOLIO_PROFILE;
const languageStore = sourceProfile?.languages ?? { ko: sourceProfile };
let currentLanguage = sourceProfile?.defaultLanguage ?? "ko";
let profile = languageStore[currentLanguage] ?? Object.values(languageStore)[0];
const PAGE = document.body.dataset.page ?? "dashboard";

function setText(id, value) {
    const element = document.getElementById(id);
    if (element && value) {
        element.textContent = value;
    }
}

function setLink(id, value) {
    const element = document.getElementById(id);
    if (element && value) {
        element.href = value;
    }
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function renderTagRow(items = []) {
    return items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("");
}

function renderList(items = []) {
    return items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function renderNavigation() {
    const navMenu = document.getElementById("navMenu");
    const navItems = (PAGE === "career" ? profile.ui.navCareer : profile.ui.navDashboard) ?? [];
    navMenu.innerHTML = navItems
        .map((item) => `<a class="nav-link" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`)
        .join("");
}

function renderSectionCopy() {
    const sections = profile.ui.sections;

    Object.entries(sections).forEach(([key, copy]) => {
        setText(`${key}Kicker`, copy.kicker);
        setText(`${key}Title`, copy.title);
        setText(`${key}Lead`, copy.lead);
    });
}

function renderHero() {
    const site = profile.site;
    document.documentElement.lang = currentLanguage;
    document.title = `${site.title} | ${site.headline}`;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
        description.setAttribute("content", site.metaDescription);
    }

    setText("heroEyebrow", site.eyebrow);
    setText("heroName", site.owner);
    setText("heroTitle", site.headline);
    setText("heroSummary", site.summary);
    setText("resumeNote", site.resumeNote);
    setText("syncDate", `${profile.ui.updatedPrefix} ${site.syncDate}`);
    setText("syncSource", site.syncSource);
    setText("heroLocation", site.location);
    setText("footerCopy", site.footerCopy);

    setText("heroGithub", profile.ui.actions.github);
    setText("heroLinkedin", profile.ui.actions.linkedin);

    setLink("heroGithub", site.github);
    setLink("heroLinkedin", site.linkedin);
    setLink("footerGithub", site.github);
    setLink("footerLinkedin", site.linkedin);
    setLink("footerEmail", `mailto:${site.email}`);

    const heroHighlights = document.getElementById("heroHighlights");
    if (heroHighlights) {
        heroHighlights.innerHTML = profile.highlights
            .map((item) => `<span class="hero-pill">${escapeHtml(item)}</span>`)
            .join("");
    }

    const metricsGrid = document.getElementById("metricsGrid");
    if (metricsGrid) {
        metricsGrid.innerHTML = profile.metrics
            .map(
                (item) => `
                    <article class="metric-card">
                        <span class="metric-value">${escapeHtml(item.value)}</span>
                        <span class="metric-label">${escapeHtml(item.label)}</span>
                    </article>
                `
            )
            .join("");
    }
}

function renderFocusAreas() {
    const focusGrid = document.getElementById("focusGrid");
    if (!focusGrid) {
        return;
    }
    focusGrid.innerHTML = profile.focusAreas
        .map(
            (item) => `
                <article class="focus-card reveal is-visible">
                    <h3 class="card-title">${escapeHtml(item.title)}</h3>
                    <p class="focus-description">${escapeHtml(item.description)}</p>
                    <div class="tag-row">${renderTagRow(item.tags)}</div>
                </article>
            `
        )
        .join("");
}

function phaseLabel(phaseId) {
    if (!phaseId) {
        return "";
    }
    const phase = profile.roadmap?.phases.find((item) => item.id === phaseId);
    return phase ? `${phase.id.replace("phase-", "Phase ")} · ${phase.title}` : "";
}

function renderPhaseTag(phaseId) {
    const label = phaseLabel(phaseId);
    return label ? `<span class="phase-tag">${escapeHtml(label)}</span>` : "";
}

function renderProjects() {
    const projectsGrid = document.getElementById("projectsGrid");
    if (!projectsGrid) {
        return;
    }
    projectsGrid.innerHTML = profile.projects
        .map(
            (item, index) => `
                <details class="project-dossier reveal is-visible" ${index === 0 ? "open" : ""}>
                    <summary class="dossier-head">
                        <div class="dossier-main">
                            <div class="project-meta">
                                <div>
                                    <h3 class="project-title">${escapeHtml(item.title)}</h3>
                                    <span class="project-role">${escapeHtml(item.role)}</span>
                                </div>
                                <span class="project-period">${escapeHtml(item.period)}</span>
                            </div>
                            <p class="project-summary">${escapeHtml(item.summary)}</p>
                            <div class="project-tags">${renderTagRow(item.tags)}${renderPhaseTag(item.phase)}</div>
                        </div>
                        <span class="detail-toggle">${escapeHtml(profile.ui.details)}</span>
                    </summary>
                    <div class="dossier-body">
                        <div class="detail-grid">
                            <div class="project-list-wrap">
                                <h4>${escapeHtml(profile.ui.contribution)}</h4>
                                <ul class="project-list">${renderList(item.contribution)}</ul>
                            </div>
                            <div class="project-list-wrap">
                                <h4>${escapeHtml(profile.ui.outcome)}</h4>
                                <ul class="project-list">${renderList(item.outcome)}</ul>
                            </div>
                        </div>
                    </div>
                </details>
            `
        )
        .join("");
}

function renderResearch() {
    const researchGrid = document.getElementById("researchGrid");
    if (!researchGrid) {
        return;
    }
    researchGrid.innerHTML = profile.research
        .map(
            (item) => `
                <article class="research-entry reveal is-visible">
                    <div class="entry-main">
                        <h3 class="research-title">${escapeHtml(item.title)}</h3>
                        <p class="research-body">${escapeHtml(item.description)}</p>
                    </div>
                    <div class="research-tags entry-tags">${renderTagRow(item.tags)}${renderPhaseTag(item.phase)}</div>
                </article>
            `
        )
        .join("");
}

function renderExperience() {
    const experienceGrid = document.getElementById("experienceGrid");
    if (!experienceGrid) {
        return;
    }
    experienceGrid.innerHTML = profile.experience
        .map(
            (item, index) => `
                <details class="timeline-entry reveal is-visible" ${index === 0 ? "open" : ""}>
                    <summary class="dossier-head">
                        <div class="dossier-main">
                            <div class="timeline-top">
                                <div>
                                    <h3 class="timeline-title">${escapeHtml(item.role)}</h3>
                                    <p class="timeline-company">${escapeHtml(item.company)}</p>
                                </div>
                                <span class="timeline-period">${escapeHtml(item.period)}</span>
                            </div>
                            <p class="timeline-summary">${escapeHtml(item.summary)}</p>
                        </div>
                        <span class="detail-toggle">${escapeHtml(profile.ui.details)}</span>
                    </summary>
                    <div class="dossier-body">
                        <ul class="timeline-list">${renderList(item.highlights)}</ul>
                    </div>
                </details>
            `
        )
        .join("");
}

function renderEducation() {
    const educationGrid = document.getElementById("educationGrid");
    if (!educationGrid) {
        return;
    }
    educationGrid.innerHTML = profile.education
        .map(
            (item) => `
                <article class="stack-card reveal is-visible">
                    <span class="stack-label">${escapeHtml(item.degree)}</span>
                    <h3 class="stack-title">${escapeHtml(item.school)}</h3>
                    <p class="stack-copy">${escapeHtml(item.focus)}</p>
                </article>
            `
        )
        .join("");
}

function renderAwards() {
    const awardsGrid = document.getElementById("awardsGrid");
    if (!awardsGrid) {
        return;
    }
    awardsGrid.innerHTML = profile.awards
        .map(
            (item) => `
                <article class="stack-card reveal is-visible">
                    <span class="stack-label">${escapeHtml(item.year)}</span>
                    <h3 class="stack-title">${escapeHtml(item.title)}</h3>
                    <p class="stack-copy">${escapeHtml(item.organization)}</p>
                    <p class="stack-copy">${escapeHtml(item.note)}</p>
                </article>
            `
        )
        .join("");
}

function renderPublications() {
    const publicationsGrid = document.getElementById("publicationsGrid");
    if (!publicationsGrid) {
        return;
    }
    publicationsGrid.innerHTML = profile.publications
        .map(
            (item) => `
                <article class="publication-entry reveal is-visible">
                    <div class="publication-topline">
                        <div>
                            <h3 class="publication-title">${escapeHtml(item.title)}</h3>
                            <span class="publication-meta">${escapeHtml(item.venue)}</span>
                        </div>
                        <span class="status-pill">${escapeHtml(item.status)}</span>
                    </div>
                    <p class="publication-note">${escapeHtml(item.note)}</p>
                    <div class="publication-tags entry-tags">${renderTagRow(item.tags)}${renderPhaseTag(item.phase)}</div>
                </article>
            `
        )
        .join("");
}

const STATUS_LABEL = {
    done: { ko: "완료", en: "Done" },
    "in-progress": { ko: "진행 중", en: "In Progress" },
    todo: { ko: "예정", en: "To Do" }
};

function statusLabel(status) {
    return STATUS_LABEL[status]?.[currentLanguage] ?? status;
}

function renderRoadmap() {
    const roadmap = profile.roadmap;
    if (!roadmap) {
        return;
    }

    setText("roadmapVision", roadmap.vision);
    setText("roadmapMission", roadmap.mission);
    setText("roadmapNorthStar", roadmap.northStar);

    const phasesList = document.getElementById("roadmapPhases");
    if (phasesList) {
        phasesList.innerHTML = roadmap.phases
        .map(
            (phase, index) => `
                <details class="phase-card reveal is-visible" ${phase.status === "in-progress" || index === 0 ? "open" : ""}>
                    <summary class="dossier-head">
                        <div class="dossier-main">
                            <div class="project-meta">
                                <div>
                                    <h3 class="project-title">${escapeHtml(phase.id.replace("phase-", "Phase "))} · ${escapeHtml(phase.title)}</h3>
                                    <span class="project-role">${escapeHtml(phase.goal)}</span>
                                </div>
                                <span class="project-period">${escapeHtml(phase.period)}</span>
                            </div>
                            <div class="phase-progress-row">
                                <span class="status-badge status-${escapeHtml(phase.status)}">${escapeHtml(statusLabel(phase.status))}</span>
                                <div class="progress-bar" role="progressbar" aria-valuenow="${Number(phase.progress) || 0}" aria-valuemin="0" aria-valuemax="100">
                                    <div class="progress-fill" style="width: ${Number(phase.progress) || 0}%;"></div>
                                </div>
                                <span class="progress-value">${Number(phase.progress) || 0}%</span>
                            </div>
                        </div>
                        <span class="detail-toggle">${escapeHtml(profile.ui.details)}</span>
                    </summary>
                    <div class="dossier-body">
                        <div class="project-list-wrap">
                            <h4>Deliverables</h4>
                            <ul class="project-list">${renderList(phase.deliverables)}</ul>
                        </div>
                        <p class="phase-completion"><strong>Done when:</strong> ${escapeHtml(phase.completionCriteria)}</p>
                    </div>
                </details>
            `
        )
        .join("");
    }

    const prioritiesList = document.getElementById("roadmapPriorities");
    if (prioritiesList) {
        prioritiesList.innerHTML = roadmap.priorities2026
        .map(
            (item) => `
                <li class="priority-item priority-${escapeHtml(item.status)}">
                    <span class="priority-rank">${escapeHtml(String(item.rank))}</span>
                    <span class="priority-title">${escapeHtml(item.title)}</span>
                    <span class="status-badge status-${escapeHtml(item.status)}">${escapeHtml(statusLabel(item.status))}</span>
                </li>
            `
        )
        .join("");
    }

    const stopList = document.getElementById("roadmapStopList");
    if (stopList) {
        stopList.innerHTML = `<ul class="stop-list">${roadmap.stopList
            .map((item) => `<li>${escapeHtml(item)}</li>`)
            .join("")}</ul>`;
    }
}

const ROUTINE_STORAGE_KEY = "kwangorithm.routineChecklist.v1";

const ROUTINE_GROUP_LABEL = {
    research: { ko: "연구", en: "Research" },
    technical: { ko: "기술", en: "Technical" },
    record: { ko: "기록", en: "Record" }
};

function pad2(value) {
    return String(value).padStart(2, "0");
}

function isoWeekKey(date) {
    const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const dayNum = target.getDay() || 7;
    target.setDate(target.getDate() + 4 - dayNum);
    const yearStart = new Date(target.getFullYear(), 0, 1);
    const weekNum = Math.ceil(((target - yearStart) / 86400000 + 1) / 7);
    return `${target.getFullYear()}-W${pad2(weekNum)}`;
}

function periodKey(cadence, date = new Date()) {
    if (cadence === "daily") {
        return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
    }
    if (cadence === "monthly") {
        return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`;
    }
    return isoWeekKey(date);
}

function loadRoutineState() {
    try {
        return JSON.parse(localStorage.getItem(ROUTINE_STORAGE_KEY) || "{}");
    } catch (error) {
        return {};
    }
}

function saveRoutineState(state) {
    localStorage.setItem(ROUTINE_STORAGE_KEY, JSON.stringify(state));
}

function renderRoutineItem(item, cadence, state) {
    const checked = state[item.id] === periodKey(cadence);
    return `
        <label class="routine-item ${checked ? "is-done" : ""}">
            <input type="checkbox" data-routine-id="${escapeHtml(item.id)}" data-cadence="${escapeHtml(cadence)}" ${checked ? "checked" : ""}>
            <span>${escapeHtml(item.label)}</span>
        </label>
    `;
}

function renderRoutineCount(id, items, cadence, state) {
    const done = items.filter((item) => state[item.id] === periodKey(cadence)).length;
    setText(id, `${done} / ${items.length}`);
}

function renderRoutines() {
    const routines = profile.routines;
    if (!routines) {
        return;
    }

    const dailyContainer = document.getElementById("routineDaily");
    if (!dailyContainer) {
        return;
    }

    const state = loadRoutineState();

    dailyContainer.innerHTML = Object.entries(routines.daily)
        .map(
            ([groupKey, items]) => `
                <div class="routine-group">
                    <h5 class="routine-group-title">${escapeHtml(ROUTINE_GROUP_LABEL[groupKey]?.[currentLanguage] ?? groupKey)}</h5>
                    ${items.map((item) => renderRoutineItem(item, "daily", state)).join("")}
                </div>
            `
        )
        .join("");
    renderRoutineCount("routineDailyCount", Object.values(routines.daily).flat(), "daily", state);

    document.getElementById("routineWeekly").innerHTML = routines.weekly
        .map((item) => renderRoutineItem(item, "weekly", state))
        .join("");
    renderRoutineCount("routineWeeklyCount", routines.weekly, "weekly", state);

    document.getElementById("routineMonthly").innerHTML = routines.monthly
        .map((item) => renderRoutineItem(item, "monthly", state))
        .join("");
    renderRoutineCount("routineMonthlyCount", routines.monthly, "monthly", state);
}

function setupRoutines() {
    const dashboard = document.getElementById("dashboard");
    if (!dashboard) {
        return;
    }
    dashboard.addEventListener("change", (event) => {
        const checkbox = event.target.closest("input[data-routine-id]");
        if (!checkbox) {
            return;
        }

        const state = loadRoutineState();
        const id = checkbox.dataset.routineId;
        const cadence = checkbox.dataset.cadence;

        if (checkbox.checked) {
            state[id] = periodKey(cadence);
        } else {
            delete state[id];
        }

        saveRoutineState(state);
        renderRoutines();
    });
}

const THREAD_STATUS_LABEL = {
    blocked: { ko: "막힘", en: "Blocked" },
    review_ready: { ko: "검토 대기", en: "Review Ready" },
    working: { ko: "진행 중", en: "Working" },
    idle: { ko: "대기", en: "Idle" },
    completed: { ko: "완료", en: "Completed" },
    failed: { ko: "실패", en: "Failed" }
};

const THREAD_STATUS_BADGE_CLASS = {
    blocked: "status-blocked",
    review_ready: "status-review",
    working: "status-in-progress",
    idle: "status-todo",
    completed: "status-done",
    failed: "status-blocked"
};

function threadStatusLabel(status) {
    return THREAD_STATUS_LABEL[status]?.[currentLanguage] ?? status;
}

function relativeTime(isoDate) {
    const then = new Date(isoDate).getTime();
    if (Number.isNaN(then)) {
        return "";
    }
    const diffMinutes = Math.round((Date.now() - then) / 60000);
    if (diffMinutes < 60) {
        return currentLanguage === "ko" ? `${Math.max(diffMinutes, 0)}분 전` : `${Math.max(diffMinutes, 0)}m ago`;
    }
    const diffHours = Math.round(diffMinutes / 60);
    if (diffHours < 24) {
        return currentLanguage === "ko" ? `${diffHours}시간 전` : `${diffHours}h ago`;
    }
    const diffDays = Math.round(diffHours / 24);
    return currentLanguage === "ko" ? `${diffDays}일 전` : `${diffDays}d ago`;
}

function renderThreads() {
    const threadsList = document.getElementById("threadsList");
    if (!threadsList) {
        return;
    }

    const snapshot = window.THREADS_SNAPSHOT;
    const threads = snapshot?.threads ?? [];

    setText("threadsMeta", snapshot?.updatedAt ? `${currentLanguage === "ko" ? "스냅샷" : "Snapshot"}: ${relativeTime(snapshot.updatedAt)}` : threadsList.dataset.emptyLabel);

    if (!threads.length) {
        threadsList.innerHTML = `<p class="thread-empty">${currentLanguage === "ko" ? "아직 동기화된 스레드가 없습니다." : "No synced threads yet."}</p>`;
        return;
    }

    threadsList.innerHTML = threads
        .map(
            (thread) => `
                <article class="thread-item">
                    <div class="thread-main">
                        <span class="thread-title">${escapeHtml(thread.title)}</span>
                        <p class="thread-summary">${escapeHtml(thread.summary ?? "")}</p>
                    </div>
                    <div class="thread-meta">
                        <span class="status-badge ${escapeHtml(THREAD_STATUS_BADGE_CLASS[thread.status] ?? "status-todo")}">${escapeHtml(threadStatusLabel(thread.status))}</span>
                        <span class="thread-time">${escapeHtml(relativeTime(thread.updatedAt))}</span>
                    </div>
                </article>
            `
        )
        .join("");
}

function renderContact() {
    const contactCard = document.getElementById("contactCard");
    if (!contactCard) {
        return;
    }
    const site = profile.site;
    const labels = profile.ui.contactLabels;

    contactCard.innerHTML = `
        <div class="contact-block">
            <p class="contact-label">${escapeHtml(labels.email)}</p>
            <p class="contact-value"><a class="contact-link" href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a></p>
        </div>
        <div class="contact-block">
            <p class="contact-label">${escapeHtml(labels.linkedin)}</p>
            <p class="contact-value"><a class="contact-link" href="${escapeHtml(site.linkedin)}" target="_blank" rel="noopener noreferrer">${escapeHtml(site.linkedinLabel)}</a></p>
        </div>
        <div class="contact-block">
            <p class="contact-label">${escapeHtml(labels.github)}</p>
            <p class="contact-value"><a class="contact-link" href="${escapeHtml(site.github)}" target="_blank" rel="noopener noreferrer">${escapeHtml(site.githubLabel)}</a></p>
        </div>
        <div class="contact-block">
            <p class="contact-label">${escapeHtml(labels.focus)}</p>
            <p class="contact-copy">${escapeHtml(site.contactNote)}</p>
        </div>
    `;
}

function renderLanguageSwitch() {
    document.querySelectorAll(".language-button").forEach((button) => {
        const isActive = button.dataset.language === currentLanguage;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

function renderPage() {
    renderLanguageSwitch();
    renderNavigation();
    renderSectionCopy();
    renderHero();
    renderFocusAreas();
    renderRoadmap();
    renderRoutines();
    renderThreads();
    renderProjects();
    renderResearch();
    renderExperience();
    renderEducation();
    renderAwards();
    renderPublications();
    renderContact();
    setText("currentYear", new Date().getFullYear());
}

function setupLanguageSwitch() {
    const languageSwitch = document.getElementById("languageSwitch");
    languageSwitch.addEventListener("click", (event) => {
        const button = event.target.closest(".language-button");
        if (!button) {
            return;
        }

        const nextLanguage = button.dataset.language;
        if (!languageStore[nextLanguage] || nextLanguage === currentLanguage) {
            return;
        }

        currentLanguage = nextLanguage;
        profile = languageStore[currentLanguage];
        renderPage();
        updateActiveLink();
    });
}

function closeMenu() {
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
}

function updateActiveLink() {
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const offset = 140;
    let currentId = sections[0]?.id ?? "";

    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - offset) {
            currentId = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
}

function setupNavigation() {
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");

    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("nav-open", isOpen);
    });

    navMenu.addEventListener("click", (event) => {
        if (event.target.closest(".nav-link")) {
            closeMenu();
        }
    });

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateActiveLink();
}

function setupReveal() {
    const revealItems = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.14,
            rootMargin: "0px 0px -32px 0px"
        }
    );

    revealItems.forEach((item) => observer.observe(item));
}

function initialize() {
    if (!profile) {
        console.error("Portfolio profile data is missing.");
        return;
    }

    renderPage();
    setupLanguageSwitch();
    setupNavigation();
    setupReveal();
    setupRoutines();
}

initialize();
