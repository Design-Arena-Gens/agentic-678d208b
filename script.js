document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const floatingCta = document.querySelector(".floating-cta");
  const orderSection = document.querySelector("#order");
  const hero = document.querySelector(".hero");

  const scrollToTarget = (element) => {
    const blockStart = element.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({ top: blockStart - 70, behavior: "smooth" });
  };

  document.querySelectorAll("[data-scroll]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const selector = trigger.getAttribute("data-scroll");
      const target = document.querySelector(selector);
      if (target) {
        scrollToTarget(target);
      }
    });
  });

  if (floatingCta && orderSection) {
    floatingCta.addEventListener("click", () => scrollToTarget(orderSection));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          floatingCta.classList.toggle("floating-cta--hidden", entry.isIntersecting);
        });
      },
      { rootMargin: "-100px 0px 0px 0px" }
    );

    observer.observe(hero);
  }

  const form = document.querySelector(".order-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const name = formData.get("name");

      const confirmation = document.createElement("div");
      confirmation.className = "order-form__confirmation";
      confirmation.innerHTML = `
        <strong>شكراً لك ${name || "عميلنا العزيز"}!</strong>
        <p>تم استلام طلبك بقيمة <strong>3500 دج</strong> مع توصيل مجاني. سنتواصل معك قريباً لتأكيد التفاصيل.</p>
      `;

      const note = form.querySelector(".order-form__note");
      if (note) {
        note.insertAdjacentElement("beforebegin", confirmation);
      } else {
        form.appendChild(confirmation);
      }

      form.reset();
      setTimeout(() => confirmation.remove(), 6000);
    });
  }
});
