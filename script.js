const content = window.portfolioContent;
const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[character]));

const renderList = (selector, items, renderItem) => {
  const element = document.querySelector(selector);
  if (!element) {
    throw new Error(`Required page element not found: ${selector}`);
  }
  element.innerHTML = items.map(renderItem).join("");
};

renderList("#about-copy", content.about, (paragraph) => `<p>${escapeHtml(paragraph)}</p>`);
renderList("#interest-list", content.interests, (interest) => `<span>${escapeHtml(interest)}</span>`);
renderList("#experience-list", content.experience, (job, index) => `
  <article class="experience-entry reveal">
    <span class="experience-index">0${index + 1}</span>
    <div class="experience-main">
      <p class="micro-label">${escapeHtml(job.period)} <span>·</span> ${escapeHtml(job.location)}</p>
      <h3>${escapeHtml(job.organization)}</h3>
      <p class="experience-role">${escapeHtml(job.role)}</p>
      <ul>${job.details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join("")}</ul>
    </div>
    <span class="entry-arrow" aria-hidden="true">↗</span>
  </article>
`);
renderList("#education-list", content.education, (degree, index) => `
  <article class="education-entry reveal">
    <span class="education-index">0${index + 1}</span>
    <div class="education-main">
      <h3>${escapeHtml(degree.degree)}</h3>
      <p>${escapeHtml(degree.institution)}</p>
      ${degree.thesis ? `<p class="thesis-line"><span>Thesis</span> ${escapeHtml(degree.thesis)}</p>` : ""}
    </div>
    <span class="education-period">${escapeHtml(degree.period)}</span>
  </article>
`);
renderList("#skill-groups", content.skills, (group) => `
  <div class="skill-group reveal">
    <h3>${escapeHtml(group.category)}</h3>
    <div class="skill-tags">${group.items.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
  </div>
`);
document.querySelector("#strengths-copy").textContent = content.strengths.join(" · ");
document.querySelector("#language-note").innerHTML = `<span>${content.languages.map(escapeHtml).join("</span><span>")}</span>`;

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const closeMenu = () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
};

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isOpen);
});
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.body.classList.add("js-ready");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}
