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
import { setStorage, getStorage, removeStorage } from "./storageManager.js";

const TOKEN_KEY = "authToken";

export function generateToken(user) {
    return {
        token: crypto.randomUUID(),
        user,
        createdAt: new Date().toISOString()
    };
}

export function saveToken(token) {
    setStorage(TOKEN_KEY, token);
}

export function getToken() {
    return getStorage(TOKEN_KEY);
}

export function removeToken() {
    removeStorage(TOKEN_KEY);
}
