/*
  Group Assignment: CIT2011 - Web Programming
  Chosen School: St. Theresa Preparatory School (61 1/2 Deanery Road, Kingston 3, Jamaica)
  Module: UI/UX & Public Navigation Controller (Student 1)
  Group Members:

  Shanice Dubidad - 2404838 - Lab time Thursday @1-3
  Cardia Brady - 2401424 - Lab time: Thursday @ 1-3
  Javel Linton - 2505276 -  Lab time: Thursday @ 1-3
  Javarie Williams - 2106846 -  Lab time: Thursday @ 1-3
  Jayden Smith - 2508195  -  Lab time: Thursday @ 1-3

*/
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("show");
            const isOpen = navLinks.classList.contains("show");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
            menuToggle.innerHTML = isOpen ? "&times;" : "&#9776;";
        });
    }

    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            formFeedback.textContent = "Thank you! Your message has been submitted to St. Theresa Preparatory School.";
            contactForm.reset();
        });
    }
});
