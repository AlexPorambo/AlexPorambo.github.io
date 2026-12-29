// Projects are visible without JavaScript. Filtering is an optional enhancement.
const filterBar = document.querySelector(".filter-bar");
if (filterBar) {
  const buttons = [...filterBar.querySelectorAll("[data-filter]")];
  const projects = [...document.querySelectorAll("[data-project]")];
  const count = filterBar.querySelector(".filter-count");

  function applyFilter(filter) {
    let visible = 0;
    projects.forEach(project => {
      const show = filter === "all" || project.dataset.kind.split(" ").includes(filter);
      project.hidden = !show;
      if (show) visible++;
    });
    buttons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    });
    count.textContent = visible + (visible === 1 ? " project" : " projects");
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });
  // A link to a project must always reveal that project, including after filtering.
  window.addEventListener("hashchange", () => {
    const project = projects.find(item => "#" + item.id === location.hash);
    if (project && project.hidden) {
      applyFilter("all");
      project.scrollIntoView();
    }
  });

  applyFilter("all");
  filterBar.hidden = false;
}
