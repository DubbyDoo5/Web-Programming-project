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
import { getStorage, setStorage } from "./storageManager.js";

const DEFAULT_USERS = [
    {
        id: 1,
        username: "Admin",
        password: "Admin@123",
        role: "admin"
    },
    {
        id: 2,
        username: "Teacher",
        password: "Teacher@123",
        role: "teacher"
    },
    {
        id: 3,
        username: "Viewer",
        password: "Viewer@123",
        role: "viewer"
    }
];

const DEFAULT_STUDENTS = [
    {
        id: "ST001",
        firstName: "John",
        lastName: "Brown",
        name: "John Brown",
        gradeLevel: "1",
        className: "Grade 1",
        semester: "2026/27 - Semester 1",
        guardianEmail: "m.brown@example.com",
        subjects: ["Mathematics", "Language Arts", "Science"]
    },
    {
        id: "ST002",
        firstName: "Mary",
        lastName: "Smith",
        name: "Mary Smith",
        gradeLevel: "2",
        className: "Grade 2",
        semester: "2026/27 - Semester 1",
        guardianEmail: "r.smith@example.com",
        subjects: ["Mathematics", "Language Arts", "Social Studies"]
    },
    {
        id: "ST003",
        firstName: "David",
        lastName: "Green",
        name: "David Green",
        gradeLevel: "4",
        className: "Grade 4",
        semester: "2026/27 - Semester 1",
        guardianEmail: "l.green@example.com",
        subjects: ["Mathematics", "Science", "Social Studies"]
    },
    {
        id: "ST004",
        firstName: "Sarah",
        lastName: "White",
        name: "Sarah White",
        gradeLevel: "5",
        className: "Grade 5",
        semester: "2026/27 - Semester 1",
        guardianEmail: "k.white@example.com",
        subjects: ["Language Arts", "Science", "Social Studies"]
    },
    {
        id: "ST005",
        firstName: "Peter",
        lastName: "James",
        name: "Peter James",
        gradeLevel: "6",
        className: "Grade 6",
        semester: "2026/27 - Semester 1",
        guardianEmail: "t.james@example.com",
        subjects: ["Mathematics", "Language Arts", "Science", "Social Studies"]
    }
];

export function initializeDatabase() {
    if (getStorage("users") === null) {
        setStorage("users", DEFAULT_USERS);
    }
    if (localStorage.getItem("schoolStudents") === null) {
        localStorage.setItem("schoolStudents", JSON.stringify(DEFAULT_STUDENTS));
    }
}

export function getUsers() {
    return getStorage("users") ?? [];
}
