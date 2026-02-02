document.addEventListener("DOMContentLoaded", () => {

  if (!window.emailjs) {
    console.error("❌ EmailJS non chargé");
    return;
  }

  // Initialisation EmailJS (SDK v4)
  emailjs.init({
    publicKey: "9KyxvRurPNuj1uxyD",
  });

  const form = document.getElementById("contactForm");
  const successMessage = document.getElementById("successMessage");

  if (!form) {
    console.error("❌ Formulaire introuvable");
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    emailjs.send(
      "service_6v7emxn",
      "template_fx5zu5p",
      {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
      }
    )
    .then(() => {
      if (successMessage) {
        successMessage.classList.remove("d-none");
      }
      form.reset();
    })
    
    .catch((error) => {
      console.error("❌ EmailJS error:", error);
      alert("Erreur lors de l'envoi du message");
    });
  });

});
