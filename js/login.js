/*
  Group Assignment: CIT2011 - Web Programming
  Chosen School: St. Theresa Preparatory School (61 1/2 Deanery Road, Kingston 3, Jamaica)
  Module: Authentication & State Database Manager (Student 2)
  Group Members:

  Shanice Dubidad - 2404838 - Lab time Thursday @1-3
  Cardia Brady - 2401424 - Lab time: Thursday @ 1-3
  Javel Linton - 2505276 -  Lab time: Thursday @ 1-3
  Javarie Williams - 2106846 -  Lab time: Thursday @ 1-3
  Jayden Smith - 2508195  -  Lab time: Thursday @ 1-3

*/
import { initializeDatabase } from "./initializeDatabase.js";
import { login } from "./authService.js";

initializeDatabase();

const ROLE_REDIRECTS = {
    admin: "admin.html",
    teacher: "teacher.html",
    viewer: "viewer.html"
};

document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const loginFeedback = document.getElementById("loginFeedback");

    if (!loginForm || !loginFeedback) return;

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        if (!username.trim() || !password) {
            loginFeedback.textContent = "Please enter both your username and password.";
            return;
        }

        const result = login(username, password);
        if (!result.success) {
            loginFeedback.textContent = result.message;
            return;
        }

        loginFeedback.style.color = "#15803D";
        loginFeedback.textContent = `Signed in as ${result.user.role}. Redirecting...`;
        const destination = ROLE_REDIRECTS[result.user.role] || "index.html";
        window.location.href = destination;
    });
});
