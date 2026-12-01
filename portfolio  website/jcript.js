const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

// Mobile Menu Toggle
if (menu && navLinks) {
  menu.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

// Contact Form Handler (Direct Delivery to mdkaiumali471@gmail.com)
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const button = document.getElementById("send-btn");
    const status = document.getElementById("status");

    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    if (status) {
      status.innerText = "";
      status.style.marginTop = "15px";
      status.style.fontSize = "15px";
    }

    const formData = new FormData(contactForm);

    fetch("https://formsubmit.co/ajax/mdkaiumali471@gmail.com", {
      method: "POST",
      headers: {
        'Accept': 'application/json'
      },
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      if (status) {
        status.style.color = "#4ade80";
        status.innerHTML = '<i class="fas fa-check-circle"></i> Message sent successfully! I will reply to your email soon.';
      }
      contactForm.reset();
    })
    .catch(error => {
      console.log("AJAX issue, submitting natively", error);
      contactForm.submit();
    })
    .finally(() => {
      button.disabled = false;
      button.innerHTML = 'Send Message';
    });
  });
}
