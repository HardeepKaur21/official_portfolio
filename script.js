// ABOUT ME SECTION -----------------------------------------------------------------------
const aboutTitle = document.getElementById("typed-about-title");
const aboutSection = document.getElementById("about");

let aboutTitleTyped = false;
const aboutTitleText = "> about me";

const aboutTabs = document.querySelectorAll(".about-tab");
const aboutTabContents = document.querySelectorAll(".about-tab-content");
let aboutSectionRevealed = false;

const hero = document.querySelector(".hero");
const navbar = document.querySelector(".site-header");

function revealItemsInside(content) {
  const items = content.querySelectorAll(".reveal-item");

  items.forEach(function (item) {
    item.classList.remove("show");
  });

  items.forEach(function (item, index) {
    setTimeout(function () {
      item.classList.add("show");
    }, index * 450);
  });
}

function typeAboutTitle() {
  let index = 0;
  aboutTitle.textContent = "";

  const typing = setInterval(function () {
    aboutTitle.textContent += aboutTitleText[index];
    index++;

    if (index >= aboutTitleText.length) {
      clearInterval(typing);
    }
  }, 90);
}

const aboutTitleObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !aboutSectionRevealed) {
        aboutSectionRevealed = true;

        typeAboutTitle();

        const activeContent = document.querySelector(
          ".about-tab-content.active",
        );

        setTimeout(function () {
          revealItemsInside(activeContent);
        }, 400);

        aboutTitleObserver.disconnect();
      }
    });
  },
  {
    threshold: 0.35,
  },
);

aboutTitleObserver.observe(aboutSection);

// Tabs
aboutTabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    const selectedTab = tab.dataset.tab;

    aboutTabs.forEach(function (button) {
      button.classList.remove("active");
    });

    aboutTabContents.forEach(function (content) {
      content.classList.remove("active");
    });

    tab.classList.add("active");

    const selectedContent = document.getElementById(selectedTab);
    selectedContent.classList.add("active");

    revealItemsInside(selectedContent);
  });
});

const navObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  },
  {
    threshold: 0.1,
  },
);

navObserver.observe(hero);

// PROJECTS SECTION ------------------------------------------------------------------
const projectsCarousel = document.getElementById("projects-carousel");
const projectLeftBtn = document.getElementById("project-left");
const projectRightBtn = document.getElementById("project-right");

function getProjectScrollAmount() {
  const firstCard = projectsCarousel.querySelector(".project-card");
  const gap = 35;

  return firstCard.offsetWidth + gap;
}

projectLeftBtn.addEventListener("click", function () {
  projectsCarousel.scrollBy({
    left: -getProjectScrollAmount(),
    behavior: "smooth",
  });
});

projectRightBtn.addEventListener("click", function () {
  projectsCarousel.scrollBy({
    left: getProjectScrollAmount(),
    behavior: "smooth",
  });
});

const comingSoonLinks = document.querySelectorAll(".coming-soon-link");

comingSoonLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();

    const projectCard = link.closest(".project-card");
    const message = projectCard.querySelector(".coming-soon-message");

    message.classList.add("show");
  });
});

// experience section -------------------------------------------------------------------
const experienceTabs = document.querySelectorAll(".experience-tab");
const experienceContents = document.querySelectorAll(".experience-tab-content");

experienceTabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    const selectedTab = tab.dataset.tab;

    experienceTabs.forEach(function (button) {
      button.classList.remove("active");
    });

    experienceContents.forEach(function (content) {
      content.classList.remove("active");
    });

    tab.classList.add("active");
    document.getElementById(selectedTab).classList.add("active");

    const selectedContent = document.getElementById(selectedTab);
    selectedContent.classList.add("active");
    revealExperienceItemsInside(selectedContent);
  });
});

const experienceSection = document.getElementById("experience");
let experienceSectionRevealed = false;

function revealExperienceItemsInside(content) {
  const items = content.querySelectorAll(".reveal-item");

  items.forEach(function (item) {
    item.classList.remove("show");
  });

  items.forEach(function (item, index) {
    setTimeout(function () {
      item.classList.add("show");
    }, index * 250);
  });
}

const experienceObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !experienceSectionRevealed) {
        experienceSectionRevealed = true;

        const activeContent = document.querySelector(
          ".experience-tab-content.active",
        );

        revealExperienceItemsInside(activeContent);

        experienceObserver.disconnect();
      }
    });
  },
  {
    threshold: 0.35,
  },
);

experienceObserver.observe(experienceSection);
