(() => {
  "use strict";

  const ROUTES = {
    chengdu: {
      number: "筹备阶段",
      title: "明确分工，规划行动",
      copy: "团队在成都围绕实践目标完成成员分工与行动规划，梳理任务安排，为深圳线下参访做好充分准备。"
    },
    shenzhen: {
      number: "参访阶段",
      title: "走进深圳，实地学习",
      copy: "团队前往深圳开展线下参观，通过实地走访与现场观察了解创新发展，在真实场景中开阔视野、积累实践经验。"
    }
  };

  const app = document.querySelector("#h5");
  const screens = [...document.querySelectorAll(".screen")];
  const navButtons = [...document.querySelectorAll(".screen-nav [data-jump]")];
  const routeStage = document.querySelector(".route-stage");
  const routeVehicle = document.querySelector(".route-vehicle");
  const resultSlides = [...document.querySelectorAll(".result-slide")];
  const resultTabs = [...document.querySelectorAll("[data-result-index]")];
  let routeVehicleTimer;

  function setViewportHeight() {
    document.documentElement.style.setProperty("--app-height", `${window.innerHeight}px`);
  }

  function jumpTo(id) {
    const screen = document.getElementById(id);
    if (!screen) return;
    screen.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function setResultSlide(index) {
    const safeIndex = Math.max(0, Math.min(resultSlides.length - 1, index));
    resultSlides.forEach((slide, slideIndex) => {
      const active = slideIndex === safeIndex;
      slide.hidden = !active;
      slide.classList.toggle("is-active", active);
      if (active) {
        const media = slide.querySelector(".result-slide__media");
        if (media) media.scrollTop = 0;
      }
    });
    resultTabs.forEach((tab, tabIndex) => {
      const active = tabIndex === safeIndex;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  document.addEventListener("click", (event) => {
    const jumpTrigger = event.target.closest("[data-jump]");
    if (jumpTrigger) jumpTo(jumpTrigger.dataset.jump);
  });

  const screenObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const index = screens.indexOf(entry.target);
        screens.forEach((screen) => screen.classList.toggle("is-visible", screen === entry.target));
        navButtons.forEach((button, buttonIndex) => {
          const active = buttonIndex === index;
          button.classList.toggle("is-active", active);
          if (active) button.setAttribute("aria-current", "page");
          else button.removeAttribute("aria-current");
        });
        document.title = `${entry.target.dataset.screen}｜川粤 HOT`;
      });
    },
    { root: app, threshold: 0.62 }
  );

  screens.forEach((screen) => screenObserver.observe(screen));

  document.querySelectorAll("[data-route]").forEach((button) => {
    button.addEventListener("click", () => {
      const data = ROUTES[button.dataset.route];
      if (!data) return;
      document.querySelectorAll("[data-route]").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      routeStage.dataset.activeRoute = button.dataset.route;
      routeVehicle.classList.remove("is-moving");
      void routeVehicle.offsetWidth;
      routeVehicle.classList.add("is-moving");
      window.clearTimeout(routeVehicleTimer);
      routeVehicleTimer = window.setTimeout(() => routeVehicle.classList.remove("is-moving"), 760);
      document.querySelector("#routeNumber").textContent = data.number;
      document.querySelector("#routeTitle").textContent = data.title;
      document.querySelector("#routeCopy").textContent = data.copy;
    });
  });

  document.querySelectorAll("[data-mission]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const mission = tab.dataset.mission;
      document.querySelectorAll("[data-mission]").forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".mission-panel").forEach((panel) => {
        const active = panel.id === `panel-${mission}`;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });
    });
  });

  resultTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setResultSlide(Number(tab.dataset.resultIndex));
    });
  });

  document.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowUp", "PageDown", "PageUp"].includes(event.key)) return;
    event.preventDefault();
    const currentIndex = screens.findIndex((screen) => screen.classList.contains("is-visible"));
    const direction = event.key === "ArrowDown" || event.key === "PageDown" ? 1 : -1;
    const nextIndex = Math.max(0, Math.min(screens.length - 1, currentIndex + direction));
    jumpTo(screens[nextIndex].id);
  });

  setViewportHeight();
  window.addEventListener("resize", setViewportHeight, { passive: true });
  window.addEventListener("orientationchange", () => window.setTimeout(setViewportHeight, 160));
  screens[0].classList.add("is-visible");
})();
