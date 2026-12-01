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
