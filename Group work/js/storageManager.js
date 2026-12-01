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
const STORAGE_PREFIX = "student2_";

export function setStorage(key, value) {
    try {
        localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch (error) {
        console.error("Unable to save browser data:", error);
    }
}

export function getStorage(key) {
    const data = localStorage.getItem(STORAGE_PREFIX + key);
    if (data === null) {
        return null;
    }
    try {
        return JSON.parse(data);
    } catch (error) {
        console.error("Unable to read stored data:", error);
        return null;
    }
}

export function removeStorage(key) {
    localStorage.removeItem(STORAGE_PREFIX + key);
}
