console.log("Week 4 script.js loaded successfully.");

const GITHUB_USERNAME = "Godblesskey";
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`;

const themeToggle = document.querySelector("#theme-toggle");
const menuToggle = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const projectsContainer = document.querySelector("#projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const reposStatus = document.querySelector("#repos-status");
const reposContainer = document.querySelector("#repos-container");
const languageFilter = document.querySelector("#language-filter");

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const messageInput = document.querySelector("#contact-message");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const formFeedback = document.querySelector("#form-feedback");

let fetchedRepos = [];

// 1. Dark Mode with localStorage persistence
function applySavedTheme() {
  const savedTheme = localStorage.getItem("theme");
  const isDark = savedTheme === "dark";
  document.body.classList.toggle("dark", isDark);
  if (themeToggle) {
    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  }
}

applySavedTheme();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  });
}

// 2. Mobile Hamburger Navigation
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 3. Featured Projects Array & Filter (Week 2)
const projects = [
  {
    title: "Structural Load Reference Sheet",
    description: "Clean single-page reference layout organizing beam and slab calculation notes.",
    tags: ["HTML/CSS"],
    link: "#contact"
  },
  {
    title: "Site Inspection Checklist UI",
    description: "Structured field-ready checklist card layout built with semantic HTML and CSS.",
    tags: ["HTML/CSS"],
    link: "#contact"
  },
  {
    title: "Interactive Project Filter & Menu",
    description: "Dynamic card renderer and mobile navigation toggle powered by JavaScript arrays and events.",
    tags: ["JavaScript", "HTML/CSS"],
    link: "#contact"
  }
];

function renderProjects(selectedFilter = "All") {
  if (!projectsContainer) return;

  const filteredProjects =
    selectedFilter === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(selectedFilter));

  projectsContainer.innerHTML = "";

  filteredProjects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const metaTop = document.createElement("div");
    metaTop.className = "card-meta-top";

    const tagLabel = document.createElement("span");
    tagLabel.className = "project-tag";
    tagLabel.textContent = project.tags.join(" · ");
    metaTop.appendChild(tagLabel);

    const heading = document.createElement("h3");
    heading.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const anchor = document.createElement("a");
    anchor.className = "card-link";
    anchor.href = project.link;
    anchor.innerHTML = "View Project &rarr;";

    card.append(metaTop, heading, desc, anchor);
    projectsContainer.appendChild(card);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter || "All");
  });
});

renderProjects("All");

// 4. Live GitHub Repos Fetch + Language Dropdown (Week 3)
function populateLanguageDropdown(repos) {
  if (!languageFilter) return;

  const uniqueLanguages = Array.from(
    new Set(repos.map((repo) => repo.language || "Other"))
  ).sort();

  languageFilter.innerHTML = '<option value="All">All Languages</option>';
  uniqueLanguages.forEach((lang) => {
    const option = document.createElement("option");
    option.value = lang;
    option.textContent = lang;
    languageFilter.appendChild(option);
  });
}

function renderRepos(selectedLanguage = "All") {
  if (!reposContainer) return;

  const visibleRepos =
    selectedLanguage === "All"
      ? fetchedRepos
      : fetchedRepos.filter((repo) => (repo.language || "Other") === selectedLanguage);

  reposContainer.innerHTML = "";

  visibleRepos.forEach((repo) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const metaTop = document.createElement("div");
    metaTop.className = "card-meta-top";

    const langBadge = document.createElement("span");
    langBadge.className = "project-tag";
    langBadge.textContent = repo.language || "Other";

    const stars = document.createElement("span");
    stars.className = "star-badge";
    stars.textContent = `★ ${repo.stargazers_count}`;

    metaTop.append(langBadge, stars);

    const name = document.createElement("h3");
    name.textContent = repo.name;

    const description = document.createElement("p");
    description.textContent = repo.description || "No description yet.";

    const repoLink = document.createElement("a");
    repoLink.className = "card-link";
    repoLink.href = repo.html_url;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.innerHTML = "View on GitHub &rarr;";

    card.append(metaTop, name, description, repoLink);
    reposContainer.appendChild(card);
  });
}

async function loadRepos() {
  if (!reposStatus || !reposContainer) return;

  reposStatus.textContent = "Loading...";
  reposStatus.classList.remove("error", "hidden");

  try {
    const response = await fetch(GITHUB_REPOS_URL);

    if (!response.ok) {
      throw new Error(`GitHub API error (${response.status})`);
    }

    const data = await response.json();

    fetchedRepos = data.sort(
      (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
    );

    if (fetchedRepos.length === 0) {
      reposStatus.textContent = "No public repositories found yet.";
      return;
    }

    reposStatus.classList.add("hidden");
    populateLanguageDropdown(fetchedRepos);
    renderRepos("All");
  } catch (error) {
    console.error("Failed to fetch GitHub repos:", error);
    reposStatus.textContent =
      "Unable to load GitHub repositories right now. Please check your connection or try again later.";
    reposStatus.classList.add("error");
  }
}

if (languageFilter) {
  languageFilter.addEventListener("change", (event) => {
    renderRepos(event.target.value);
  });
}

loadRepos();

// 5. Contact Form Validation (Week 4)
function setFieldState(inputEl, errorEl, message) {
  if (inputEl) {
    inputEl.classList.toggle("invalid", Boolean(message));
    inputEl.setAttribute("aria-invalid", message ? "true" : "false");
  }
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

if (contactForm && nameInput && emailInput && messageInput) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const messageVal = messageInput.value.trim();

    let isValid = true;

    if (!nameVal) {
      setFieldState(nameInput, nameError, "Please enter your name.");
      isValid = false;
    } else {
      setFieldState(nameInput, nameError, "");
    }

    if (!emailVal) {
      setFieldState(emailInput, emailError, "Please enter your email address.");
      isValid = false;
    } else if (!isValidEmail(emailVal)) {
      setFieldState(emailInput, emailError, "Please enter a valid email address (e.g., name@example.com).");
      isValid = false;
    } else {
      setFieldState(emailInput, emailError, "");
    }

    if (!messageVal) {
      setFieldState(messageInput, messageError, "Please enter a message.");
      isValid = false;
    } else if (messageVal.length < 20) {
      setFieldState(
        messageInput,
        messageError,
        `Message must be at least 20 characters (${messageVal.length}/20).`
      );
      isValid = false;
    } else {
      setFieldState(messageInput, messageError, "");
    }

    if (!isValid) {
      if (formFeedback) {
        formFeedback.textContent = "Please fix the highlighted fields above before submitting.";
        formFeedback.className = "form-feedback error";
      }
      return;
    }

    if (formFeedback) {
      formFeedback.textContent = `Thank you, ${nameVal}! Your message has been validated and recorded.`;
      formFeedback.className = "form-feedback success";
    }

    contactForm.reset();
    setFieldState(nameInput, nameError, "");
    setFieldState(emailInput, emailError, "");
    setFieldState(messageInput, messageError, "");
  });
                         }
      
