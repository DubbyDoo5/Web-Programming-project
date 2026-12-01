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
