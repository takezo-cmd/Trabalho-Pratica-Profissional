(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA || {};

  const setText = (selector, value) => {
    if (!value) return;
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = value;
    });
  };

  const firstName = (data.nome || "Pedro").trim().split(/\s+/)[0];
  setText("[data-nome]", data.nome);
  setText("[data-primeiro-nome]", firstName);
  setText("[data-iniciais]", data.iniciais);
  setText("[data-cargo]", data.cargo);
  setText("[data-resumo]", data.resumo);
  setText("[data-sobre]", data.sobre);
  setText("[data-area]", data.areaInteresse);
  setText("[data-area-codigo]", `"${data.areaInteresse || "Desenvolvimento"}"`);
  setText("[data-curso]", data.curso);
  setText("[data-instituicao]", data.instituicao);
  setText("[data-periodo]", data.periodo);
  setText("[data-localizacao]", data.localizacao);
  setText("[data-objetivo]", data.objetivo);
  setText("[data-year]", new Date().getFullYear());

  const emailLink = document.querySelector("[data-email-link]");
  if (emailLink && data.email) emailLink.href = `mailto:${data.email}`;

  const githubLink = document.querySelector("[data-github-link]");
  if (githubLink) {
    if (data.github) {
      githubLink.href = data.github;
      githubLink.hidden = false;
    }
    else githubLink.hidden = true;
  }

  const linkedinLink = document.querySelector("[data-linkedin-link]");
  if (linkedinLink) {
    if (data.linkedin) {
      linkedinLink.href = data.linkedin;
      linkedinLink.hidden = false;
    }
    else linkedinLink.hidden = true;
  }

  const phoneLink = document.querySelector("[data-phone-link]");
  if (phoneLink && data.telefone) {
    phoneLink.href = `tel:${data.telefone.replace(/\D/g, "")}`;
    phoneLink.textContent = data.telefone;
  }

  const values = Object.values(data).map(String);
  const hasPendingData = values.some((value) =>
    /\[.+\]|exemplo\.com|seu-usuario/i.test(value)
  );
  const pendingNotice = document.querySelector("[data-pending-notice]");
  if (pendingNotice) pendingNotice.hidden = !hasPendingData;

  const menuButton = document.querySelector(".menu-button");
  const nav = document.querySelector(".main-nav");

  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  };

  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    nav?.classList.toggle("is-open", !isOpen);
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  const themeButton = document.querySelector(".theme-button");
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("portfolio-theme");
  } catch {
    // O tema funciona mesmo quando o navegador bloqueia armazenamento local.
  }
  if (savedTheme === "light") document.documentElement.dataset.theme = "light";

  themeButton?.addEventListener("click", () => {
    const isLight = document.documentElement.dataset.theme === "light";
    document.documentElement.dataset.theme = isLight ? "dark" : "light";
    try {
      localStorage.setItem("portfolio-theme", isLight ? "dark" : "light");
    } catch {
      // Sem persistência, o tema permanece ativo somente nesta visita.
    }
  });

  document.querySelector(".print-button")?.addEventListener("click", () => window.print());

  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;

  document.querySelectorAll(".reveal").forEach((element) => {
    if (observer) observer.observe(element);
    else element.classList.add("is-visible");
  });

  let lastScroll = 0;
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;
    header?.classList.toggle("is-scrolled", currentScroll > 16);
    header?.classList.toggle("is-hidden", currentScroll > lastScroll && currentScroll > 180);
    lastScroll = currentScroll;
  }, { passive: true });
})();
