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
import { getUsers } from "./initializeDatabase.js";
import { generateToken, saveToken, getToken, removeToken } from "./tokenHandler.js";

export function login(username, password) {
    const normalizedUsername = username.trim().toLowerCase();
    const matchedUser = getUsers().find(
        (person) =>
            person.username.toLowerCase() === normalizedUsername &&
            person.password === password
    );

    if (!matchedUser) {
        return {
            success: false,
            message: "Incorrect username or password."
        };
    }

    const authenticatedUser = {
        id: matchedUser.id,
        username: matchedUser.username,
        role: matchedUser.role
    };

    const token = generateToken(authenticatedUser);
    saveToken(token);

    return {
        success: true,
        user: authenticatedUser,
        token
    };
}

export function logout() {
    removeToken();
}

export function getCurrentSession() {
    return getToken();
}
