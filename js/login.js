/*
  Group Assignment: CIT2011 - Web Programming
  Chosen School: St. Theresa Preparatory School (61 1/2 Deanery Road, Kingston 3, Jamaica)
  Module: Authentication & State Database Manager (Student 2)
  Group Members:
  1. Cardia Brady - 2401424 - Lab Time: Thursday @ 1-3
  2. [Member 2 Name] - [ID#] - [Lab Day/Time]
  3. [Member 3 Name] - [ID#] - [Lab Day/Time]
  4. [Member 4 Name] - [ID#] - [Lab Day/Time]
  5. [Member 5 Name] - [ID#] - [Lab Day/Time]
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
