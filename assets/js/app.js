const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealElements.forEach((element) => revealObserver.observe(element));

function money(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

function courseCard(course) {
  return `
    <article class="course-card reveal">
      <div class="tag-row">
        <span class="tag">${course.category}</span>
        <span class="tag">${course.level}</span>
      </div>
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <div class="price-row">
        <div>
          <div class="meta-label">${course.duration} • ${course.modules} modules</div>
          <div class="price">${money(course.price)}</div>
        </div>
        <a class="button" href="course.html?slug=${course.slug}">Open Page</a>
      </div>
    </article>
  `;
}

function mountFeaturedCategories() {
  const target = document.querySelector("#featured-categories");
  if (!target) return;
  target.innerHTML = courseCategories.slice(0, 8).map((category, index) => `
    <article class="feature-card reveal delay-${index % 3}" style="background:${gradients[index % gradients.length]};">
      <div class="tag-row">
        <span class="tag">${category.icon}</span>
        <span class="tag">${category.courses.length} courses</span>
      </div>
      <h3>${category.name}</h3>
      <p>${category.theme}</p>
      <a class="button button-ghost" href="courses.html">Explore Track</a>
    </article>
  `).join("");
  target.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
}

function mountCourseCatalog() {
  const grid = document.querySelector("#course-grid");
  const search = document.querySelector("#search");
  const category = document.querySelector("#category");
  if (!grid || !search || !category) return;

  category.innerHTML += courseCategories.map((item) => `<option value="${item.name}">${item.name}</option>`).join("");

  const render = () => {
    const query = search.value.trim().toLowerCase();
    const currentCategory = category.value;
    const filtered = allCourses.filter((course) => {
      const matchesQuery = [course.title, course.category, course.description, course.level].join(" ").toLowerCase().includes(query);
      const matchesCategory = currentCategory === "all" || course.category === currentCategory;
      return matchesQuery && matchesCategory;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">No courses matched your search. Try a different keyword or category.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(courseCard).join("");
    grid.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
  };

  search.addEventListener("input", render);
  category.addEventListener("change", render);
  render();
}

function mountCourseDetail() {
  const root = document.querySelector("#course-detail-root");
  if (!root) return;
  const slug = new URLSearchParams(window.location.search).get("slug");
  const course = allCourses.find((item) => item.slug === slug) || allCourses[0];
  document.title = `${course.title} | Synix Academy`;

  root.innerHTML = `
    <section class="course-hero">
      <article class="course-copy reveal" style="background:${course.gradient};">
        <div class="tag-row">
          <span class="tag">${course.category}</span>
          <span class="tag">${course.level}</span>
          <span class="tag">${course.duration}</span>
        </div>
        <h1>${course.title}</h1>
        <p>This course is crafted for learners who want premium structure, practical builds, and a sharper path to confident execution. You will move from fundamentals to real delivery with guided projects and polished outcomes.</p>
        <ul class="course-meta">
          <li><span>Modules</span><strong>${course.modules} structured lessons</strong></li>
          <li><span>Projects</span><strong>${course.projects} portfolio builds</strong></li>
          <li><span>Mentor direction</span><strong>${course.mentorHours}+ guided hours</strong></li>
          <li><span>Tools</span><strong>${course.tools}</strong></li>
        </ul>
        <div class="course-content">
          <article>
            <span class="meta-label">You will learn</span>
            <ul>
              <li>Core foundations of ${course.title} with guided examples</li>
              <li>How to build production-minded projects in ${course.category}</li>
              <li>Best practices, workflows, debugging, and deployment thinking</li>
              <li>How to package your output for portfolio or career growth</li>
            </ul>
          </article>
          <article>
            <span class="meta-label">Course flow</span>
            <ul>
              <li>Module 1: Setup, orientation, and fundamentals</li>
              <li>Module 2: Guided build sprint with instructor logic</li>
              <li>Module 3: Advanced workflows, optimization, and polish</li>
              <li>Module 4: Capstone completion and publishing strategy</li>
            </ul>
          </article>
        </div>
      </article>
      <aside class="purchase-card reveal delay-1">
        <span class="meta-label">Enroll now</span>
        <h2>Enrollment Info</h2>
        <div class="price">${money(course.price)}</div>
        <p>Use this premium enrollment form layout as a clean front-end section. It is now fully local and not connected to any external form service.</p>
        <form class="purchase-form">
          <input type="hidden" name="course" value="${course.title}">
          <input type="hidden" name="course_slug" value="${course.slug}">
          <label>Full Name<input type="text" name="name" placeholder="Your full name"></label>
          <label>Email Address<input type="email" name="email" placeholder="you@example.com"></label>
          <label>Phone Number<input type="tel" name="phone" placeholder="+91 98765 43210"></label>
          <label>Message<textarea name="message" rows="4" placeholder="I want to enroll in ${course.title}"></textarea></label>
          <button type="button">Enrollment Closed For Setup</button>
        </form>
        <div class="config-note">This section is currently UI-only. If you want, I can connect it later to email, WhatsApp, Google Sheets, or your own backend.</div>
        <p class="purchase-note">Want more options? Browse the full catalog and compare tracks before you decide.</p>
      </aside>
    </section>
  `;

  root.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
}

mountFeaturedCategories();
mountCourseCatalog();
mountCourseDetail();
