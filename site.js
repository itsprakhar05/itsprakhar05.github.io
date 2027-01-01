const filters = document.querySelector(".filters");
const filterButtons = Array.from(filters.querySelectorAll("button"));
const projects = Array.from(document.querySelectorAll(".project"));
const results = document.querySelector("#results");

filters.hidden = false;

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;

  const category = button.dataset.filter;
  for (const filter of filterButtons) {
    filter.setAttribute("aria-pressed", String(filter === button));
  }
  for (const project of projects) {
    project.hidden = category !== "all" && !project.dataset.category.split(" ").includes(category);
  }

  const count = projects.filter((project) => !project.hidden).length;
  results.textContent = `${count} ${count === 1 ? "project" : "projects"} shown.`;
});

const chart = document.querySelector("#wind-chart");
const ctx = chart.getContext("2d");

function drawTrace(values, color) {
  const margin = 32;
  const step = (chart.width - 2 * margin) / (values.length - 1);
  ctx.beginPath();
  values.forEach((value, index) => {
    const x = margin + index * step;
    const y = chart.height - margin - value;
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();
}

if (ctx) {
  drawTrace([25, 39, 29, 43, 61, 50, 68, 91, 69, 75, 58, 77, 94, 87, 111, 104, 119, 106], "#78e5c2");
  drawTrace([19, 25, 40, 33, 51, 59, 55, 73, 63, 85, 68, 64, 87, 97, 93, 110, 109, 126], "#78e5c26b");
}
