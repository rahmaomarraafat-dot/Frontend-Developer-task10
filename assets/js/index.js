// mode
if (localStorage.getItem("mode")) {
  if (localStorage.getItem("mode") == "dark") {
    document.querySelector("html").classList.add("dark");
  } else {
    document.querySelector("html").classList.remove("dark");
  }
} else {
  localStorage.setItem("mode", "dark");
}
document
  .getElementById("theme-toggle-button")
  .addEventListener("click", function () {
    document.querySelector("html").classList.toggle("dark");
    if (localStorage.getItem("mode") == "dark") {
      localStorage.setItem("mode", "light");
    } else {
      localStorage.setItem("mode", "dark");
    }
  });
// _______________nav_active____________________
let navLinkS = document.querySelectorAll(".nav-links a");
let allSections = document.querySelectorAll("section");
window.addEventListener("scroll", function () {
  let currentSection;
  for (let i = 0; i < allSections.length; i++) {
    if (scrollY >= allSections[i].offsetTop) {
      currentSection = allSections[i].getAttribute("id");
    }
  }
  for (let i = 0; i < navLinkS.length; i++) {
    if (navLinkS[i].getAttribute("href") == `#${currentSection}`) {
      navLinkS[i].classList.add("active");
    } else {
      navLinkS[i].classList.remove("active");
    }
  }
});

// ______________________________________
//  Settings Sidebar Toggle
document
  .getElementById("settings-toggle")
  .addEventListener("click", function () {
    document
      .getElementById("settings-sidebar")
      .classList.toggle("translate-x-full");

    document.getElementById("settings-toggle").classList.toggle("show");
  });

let allFonts = document.querySelectorAll(".myFonts button");

for (let i = 0; i < allFonts.length; i++) {
  allFonts[i].addEventListener("click", function () {
    for (let j = 0; j < allFonts.length; j++) {
      allFonts[j].classList.remove("active");
    }

    allFonts[i].classList.add("active");

    let font = allFonts[i].getAttribute("data-font");
    localStorage.setItem("font", font);

    applyFont(font);
  });
}

function applyFont(font) {
  clearFont();

  if (font === "alexandria") {
    document.body.classList.add("font-alexandria");
  } else if (font === "cairo") {
    document.body.classList.add("font-cairo");
  } else if (font === "tajawal") {
    document.body.classList.add("font-tajawal");
  }
}

function clearFont() {
  document.body.classList.remove(
    "font-alexandria",
    "font-cairo",
    "font-tajawal"
  );
}

function getData() {
  let fontLocal = localStorage.getItem("font");

  if (fontLocal) {
    applyFont(fontLocal);

    for (let i = 0; i < allFonts.length; i++) {
      if (allFonts[i].getAttribute("data-font") === fontLocal) {
        allFonts[i].classList.add("active");
      } else {
        allFonts[i].classList.remove("active");
      }
    }
  }
}

getData();
// _______________________________________________________________
var grid = document.getElementById("theme-colors-grid");
var html = document.documentElement;

grid.addEventListener("click", function (e) {
  var btn = e.target.closest("button");
  if (!btn) return;

  var primary = btn.getAttribute("data-primary");
  var secondary = btn.getAttribute("data-secondary");

  html.style.setProperty("--color-primary", primary);
  html.style.setProperty("--color-secondary", secondary);
  html.style.setProperty("--color-accent", secondary);

  var buttons = grid.querySelectorAll("button");

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("ring-2", "ring-offset-2", "ring-offset-white");
  }

  btn.classList.add("ring-2", "ring-offset-2", "ring-offset-white");
});
// ____________________________________
var closeBtn = document.getElementById("close-settings");
var settingsSidebar = document.getElementById("settings-sidebar");

closeBtn.addEventListener("click", function () {
  settingsSidebar.classList.add("translate-x-full");
  document.getElementById("settings-toggle").classList.toggle("show");
});
// ______________________________________________________
// section testimonial
var widthCard = document.querySelector(".testimonial-card").offsetWidth;
console.log(widthCard);
var index = 0;

document
  .getElementById("next-testimonial")
  .addEventListener("click", function () {
    index++;
    if (index == 4) {
      index = 0;
    }
    update();
    // console.log("lllll");
  });
function update() {
  document.getElementById(
    "testimonials-carousel"
  ).style.transform = `translateX(${widthCard * index}px)`;
}
document
  .getElementById("prev-testimonial")
  .addEventListener("click", function () {
    index--;
    if (index < 0) {
      index = 3;
    }
    update();
  });
var allIndecators = document.querySelectorAll(".carousel-indicator"); // console.log(allIndecators);
for (let i = 0; i < allIndecators.length; i++) {
  allIndecators[i].addEventListener("click", function () {
    for (let j = 0; j < allIndecators.length; j++) {
      allIndecators[j].classList.remove(
        "active",
        "bg-accent",
        "dark:bg-slate-600",
        "scale-125"
      );
    }
    allIndecators[i].classList.add(
      "active",
      "bg-accent",
      "dark:bg-slate-600",
      "scale-125"
    );
    index = i;
    update();
  });
}
// __________________________________________________________
//section portfolio
var allCard = document.querySelectorAll(".portfolio-item ");
var allFiltersBtn = document.querySelectorAll("#portfolio-filters button");

for (let i = 0; i < allFiltersBtn.length; i++) {
  allFiltersBtn[i].addEventListener("click", function () {
    var category = allFiltersBtn[i].getAttribute("data-filter");
    for (let j = 0; j < allFiltersBtn.length; j++) {
      allFiltersBtn[j].classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary"
      );
    }
    allFiltersBtn[i].classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary"
    );
    for (let x = 0; x < allCard.length; x++) {
      // transition: opacity 0.3s, transform 0.3s; opacity: 1;
      allCard[x].style.transition = "transition: opacity 0.3s, transform 0.3s;";
      allCard[x].style.opacity = "0";
      allCard[x].style.transform = "scale(0.8)";
      setTimeout(() => {
        allCard[x].style.display = "none";
      }, 400);
      // allCard[x].style.display = "none";
    }
    setTimeout(() => {
      for (let i = 0; i < allCard.length; i++) {
        if (
          allCard[i].getAttribute("data-category") == category ||
          category == "all"
        ) {
          allCard[i].style.display = "block";
          setTimeout(() => {
            allCard[i].style.transition =
              "transition: opacity 0.3s, transform 0.3s;";
            allCard[i].style.opacity = "1";
            allCard[i].style.transform = "scale(1)";
          }, 100);
        }
      }
    }, 400);
  });
}
