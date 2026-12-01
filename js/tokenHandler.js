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
