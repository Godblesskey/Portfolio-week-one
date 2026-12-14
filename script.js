console.log("Week 2 script.js loaded successfully.");

const menuToggle = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const projectsContainer = document.querySelector("#projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");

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

const projects = [
  {
    title: "Structural Load Reference Sheet",
    description: "Clean single-page reference layout organizing beam and slab calculation notes.",
    tags: ["HTML/CSS"],
    link: "#"
  },
  {
    title: "Site Inspection Checklist UI",
    description: "Structured field-ready checklist card layout built with semantic HTML and CSS.",
    tags: ["HTML/CSS"],
    link: "#"
  },
  {
    title: "Interactive Project Filter & Menu",
    description: "Dynamic card renderer and mobile navigation toggle powered by JavaScript arrays and events.",
    tags: ["JavaScript", "HTML/CSS"],
    link: "#"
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

    const tagLabel = document.createElement("span");
    tagLabel.className = "project-tag";
    tagLabel.textContent = project.tags.join(" · ");

    const heading = document.createElement("h3");
    heading.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const anchor = document.createElement("a");
    anchor.className = "card-link";
    anchor.href = project.link;
    anchor.innerHTML = "View Project &rarr;";

    card.append(tagLabel, heading, desc, anchor);
    projectsContainer.appendChild(card);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selected = button.dataset.filter || "All";
    renderProjects(selected);
  });
});

renderProjects("All");
