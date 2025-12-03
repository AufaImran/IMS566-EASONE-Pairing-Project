// my-task.js (ApexCharts version)
// --------------------------------------------------------

document.addEventListener("DOMContentLoaded", function () {
  const chartEl = document.getElementById("myTaskChart");
  if (!chartEl) return;

  // Data ikut table Tasks Progress
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const tasksCompleted = [4, 2, 1, 2, 1];

  // ApexChart settings
  const options = {
    chart: {
      type: "bar",
      height: 300,
      toolbar: { show: false },
    },
    series: [
      {
        name: "Tasks Completed",
        data: tasksCompleted,
      },
    ],
    xaxis: {
      categories: labels,
      title: { text: "Day of Week" },
    },
    yaxis: {
      title: { text: "Number of Tasks" },
      min: 0,
      max: 5,
      tickAmount: 5,
    },
    colors: ["#5360F0"], // Easeon Blue
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: "45%",
      },
    },
    dataLabels: {
      enabled: true,
      style: { colors: ["#000"] },
    },
    tooltip: {
      y: {
        formatter: (value) => `${value} tasks completed`,
      },
    },
  };

  const chart = new ApexCharts(chartEl, options);
  chart.render();
});

// --------------------------------------------------------
// FLOATING NOTIFICATION PANEL
// --------------------------------------------------------

const notifyBtn = document.getElementById("notifyBtn");
const notifyPanel = document.getElementById("notifyPanel");

if (notifyBtn && notifyPanel) {
  notifyBtn.addEventListener("click", () => {
    notifyPanel.style.display =
      notifyPanel.style.display === "block" ? "none" : "block";
  });
}

// --------------------------------------------------------
// TITLE ANIMATION
// --------------------------------------------------------

const titles = ["EASEON – My Task", "📘 Stay on Track!"];
let ti = 0;

setInterval(() => {
  document.title = titles[ti % titles.length];
  ti++;
}, 2500);
