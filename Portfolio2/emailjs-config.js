// emailjs-config.js

document.addEventListener("DOMContentLoaded", () => {

    if (typeof emailjs === "undefined") {
      console.error("❌ EmailJS non chargé");
      return;
    }
  
    // 🔐 Initialisation EmailJS
    emailjs.init("9KyxvRurPNuj1uxyD");
  
    const form = document.getElementById("contactForm");
    const successMessage = document.getElementById("successMessage");
  
    if (!form) {
      console.error("❌ Formulaire introuvable");
      return;
    }
  
    form.addEventListener("submit", (e) => {
      e.preventDefault();
  
      const params = {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
      };
  
      emailjs
        .send("service_6v7emxn", "template_fx5zu5p", params)
        .then(() => {
          successMessage.classList.remove("d-none");
          form.reset();
        })
        .catch((error) => {
          console.error("❌ EmailJS Error :", error);
          alert("Erreur lors de l'envoi du message");
        });
    });
  
  });
  