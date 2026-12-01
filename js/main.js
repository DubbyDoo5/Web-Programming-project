/*
  Group Assignment: CIT2011 - Web Programming
  Chosen School: St. Theresa Preparatory School (61 1/2 Deanery Road, Kingston 3, Jamaica)
  Module: UI/UX & Public Navigation Controller (Student 1)
  Group Members:
  1. Cardia Brady - 2401424 - Lab Time: Thursday @ 1-3
  2. [Member 2 Name] - [ID#] - [Lab Day/Time]
  3. [Member 3 Name] - [ID#] - [Lab Day/Time]
  4. [Member 4 Name] - [ID#] - [Lab Day/Time]
  5. [Member 5 Name] - [ID#] - [Lab Day/Time]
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
