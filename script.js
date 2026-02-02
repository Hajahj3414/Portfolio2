document.addEventListener("DOMContentLoaded", () => {

  /* =====================
     AOS INIT
  ===================== */
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 1000,
      once: true
    });
  }

  /* =====================
     NAVBAR SCROLL
  ===================== */
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    }
  });

  /* =====================
     BACK TO TOP
  ===================== */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.style.display = window.scrollY > 300 ? "block" : "none";
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* =====================
     SKILL BARS
  ===================== */
  const skillBars = document.querySelectorAll(".skill-bar .fill");
  const animateSkills = () => {
    skillBars.forEach(bar => {
      const value = bar.getAttribute("data-fill");
      if (value) bar.style.width = value;
    });
  };
  window.addEventListener("load", animateSkills);

  /* =====================
     DARK / LIGHT MODE
  ===================== */
  const modeToggle = document.querySelector(".mode-toggle");

  if (modeToggle) {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark");
      modeToggle.classList.replace("bi-moon-fill", "bi-sun-fill");
    }

    modeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");

      if (document.body.classList.contains("dark")) {
        modeToggle.classList.replace("bi-moon-fill", "bi-sun-fill");
        localStorage.setItem("theme", "dark");
      } else {
        modeToggle.classList.replace("bi-sun-fill", "bi-moon-fill");
        localStorage.setItem("theme", "light");
      }
    });
  }

  /* =====================
     EMAILJS
  ===================== */
  if (typeof emailjs !== "undefined") {
    emailjs.init("9KyxvRurPNuj1uxyD"); // 🔑 TA PUBLIC KEY

    const form = document.getElementById("contactForm");
    const successMessage = document.getElementById("successMessage");

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();

        emailjs.send(
          "service_6v7emxn",
          "template_fx5zu5p",
          {
            from_name: document.getElementById("name").value,
            from_email: document.getElementById("email").value,
            subject: document.getElementById("subject").value,
            message: document.getElementById("message").value
          }
        )
        .then(() => {
          if (successMessage) {
            successMessage.classList.remove("d-none");
          }
          form.reset();
        })
        .catch(error => {
          console.error("EmailJS error:", error);
          alert("❌ Erreur lors de l'envoi du message");
        });
      });
    }
  } else {
    console.error("EmailJS non chargé");
  }

});
