/*
  Group Assignment: CIT2011 - Web Programming
  Chosen School: St. Theresa Preparatory School (61 1/2 Deanery Road, Kingston 3, Jamaica)
  Module: Administrative Interface Developer (Student 3)
  Group Members:

  Shanice Dubidad - 2404838 - Lab time Thursday @1-3
  Cardia Brady - 2401424 - Lab time: Thursday @ 1-3
  Javel Linton - 2505276 -  Lab time: Thursday @ 1-3
  Javarie Williams - 2106846 -  Lab time: Thursday @ 1-3
  Jayden Smith - 2508195  -  Lab time: Thursday @ 1-3

*/
let students = [];
let editIndex = -1;

const INITIAL_STUDENTS = [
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

function getValue(id) {
    const el = document.getElementById(id);
    return el ? el.value.trim() : "";
}

function loadData(key) {
    const data = localStorage.getItem(key);
    if (data === null) {
        return [];
    }
    try {
        return JSON.parse(data);
    } catch (error) {
        console.error("Error parsing storage key:", key, error);
        return [];
    }
}

function saveData() {
    localStorage.setItem("schoolStudents", JSON.stringify(students));
}

function registryIsAdmin() {
    try {
        const token = JSON.parse(localStorage.getItem("student2_authToken"));
        return Boolean(token && token.user && token.user.role === "admin");
    } catch (error) {
        return false;
    }
}

function findStudent(id) {
    return students.findIndex((student) => student.id === id);
}

function saveStudent(event) {
    event.preventDefault();
    if (!registryIsAdmin()) return;

    const id = getValue("studentId").toUpperCase();
    const firstName = getValue("firstName");
    const lastName = getValue("lastName");
    const gradeLevel = getValue("gradeLevel");
    const semester = getValue("semester");
    const guardianEmail = getValue("guardianEmail");

    if (!id || !firstName || !lastName || !gradeLevel || !semester || !guardianEmail) {
        alert("Please complete all student details.");
        return;
    }

    if (editIndex === -1 && findStudent(id) !== -1) {
        alert("This student ID already exists.");
        return;
    }

    const fullName = `${firstName} ${lastName}`;
    const className = `Grade ${gradeLevel}`;

    if (editIndex === -1) {
        students.push({
            id,
            firstName,
            lastName,
            name: fullName,
            gradeLevel,
            className,
            semester,
            guardianEmail,
            subjects: ["Mathematics", "Language Arts", "Science", "Social Studies"]
        });
    } else {
        students[editIndex].firstName = firstName;
        students[editIndex].lastName = lastName;
        students[editIndex].name = fullName;
        students[editIndex].gradeLevel = gradeLevel;
        students[editIndex].className = className;
        students[editIndex].semester = semester;
        students[editIndex].guardianEmail = guardianEmail;
    }

    saveData();
    clearStudentForm();
    refreshRegistry();

    if (typeof syncFeeRecords === "function") {
        syncFeeRecords();
        populateStudentDropdown();
        displayFees();
    }
}

function clearStudentForm() {
    const form = document.getElementById("studentForm");
    if (form) form.reset();
    const idInput = document.getElementById("studentId");
    if (idInput) idInput.readOnly = false;
    const saveBtn = document.getElementById("saveButton");
    if (saveBtn) saveBtn.textContent = "Register Student";
    editIndex = -1;
}

function editStudent(index) {
    if (!registryIsAdmin()) return;
    const student = students[index];
    editIndex = index;

    document.getElementById("studentId").value = student.id;
    document.getElementById("studentId").readOnly = true;
    document.getElementById("firstName").value = student.firstName || student.name.split(" ")[0] || "";
    document.getElementById("lastName").value = student.lastName || student.name.split(" ").slice(1).join(" ") || "";
    document.getElementById("gradeLevel").value = student.gradeLevel || student.className.replace("Grade ", "");
    document.getElementById("semester").value = student.semester || "2026/27 - Semester 1";
    document.getElementById("guardianEmail").value = student.guardianEmail || "";
    document.getElementById("saveButton").textContent = "Update Student";
    document.getElementById("firstName").focus();
}

function hasLinkedRecords(id) {
    const grades = loadData("schoolGrades");
    const fees = loadData("schoolFees");

    const hasGrade = grades.some((grade) => grade.studentId === id);
    const hasPayment = fees.some((fee) => fee.studentId === id && fee.paid > 0);

    return hasGrade || hasPayment;
}

function deleteStudent(index) {
    if (!registryIsAdmin()) return;
    if (hasLinkedRecords(students[index].id)) {
        alert("This student has linked grades or paid tuition records. Resolve those records first.");
        return;
    }

    if (confirm("Delete this student?")) {
        students.splice(index, 1);
        saveData();
        clearStudentForm();
        refreshRegistry();
    }
}

function addCell(row, value) {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
}

function addButton(cell, label, action, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    if (label === "Delete") {
        button.className = "delete";
    }
    button.onclick = () => action(index);
    cell.appendChild(button);
}

function displayStudents() {
    if (!registryIsAdmin()) return;

    const search = getValue("searchStudent").toLowerCase();
    const semesterFilter = getValue("filterSemester");
    const table = document.getElementById("studentTable");
    if (!table) return;

    table.innerHTML = "";

    students.forEach((student, index) => {
        const fullName = student.name || `${student.firstName} ${student.lastName}`.trim();
        const gradeDisplay = student.className || `Grade ${student.gradeLevel}`;
        const studentSemester = student.semester || "2026/27 - Semester 1";

        const matchesSearch =
            fullName.toLowerCase().includes(search) ||
            student.id.toLowerCase().includes(search);
        const matchesSemester = semesterFilter === "" || studentSemester === semesterFilter;

        if (matchesSearch && matchesSemester) {
            const row = document.createElement("tr");
            addCell(row, student.id);
            addCell(row, fullName);
            addCell(row, gradeDisplay);
            addCell(row, studentSemester);
            addCell(row, student.guardianEmail || "N/A");

            const actionCell = document.createElement("td");
            addButton(actionCell, "Edit", editStudent, index);
            addButton(actionCell, "Delete", deleteStudent, index);
            row.appendChild(actionCell);

            table.appendChild(row);
        }
    });

    if (table.rows.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 6;
        cell.textContent = "No students found.";
        row.appendChild(cell);
        table.appendChild(row);
    }
}

function updateOptions() {
    const filter = document.getElementById("filterSemester");
    if (!filter) return;

    const oldFilter = filter.value;
    filter.innerHTML = '<option value="">All semesters</option>';

    const semesters = [...new Set(students.map((s) => s.semester || "2026/27 - Semester 1"))];
    semesters.forEach((semester) => {
        const option = document.createElement("option");
        option.value = semester;
        option.textContent = semester;
        filter.appendChild(option);
    });

    if (semesters.includes(oldFilter)) {
        filter.value = oldFilter;
    }
}

function displayAdminAcademicMatrix() {
    const tableBody = document.getElementById("adminGradesTable");
    if (!tableBody) return;

    const grades = loadData("schoolGrades");
    tableBody.innerHTML = "";

    if (grades.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 7;
        cell.textContent = "No academic grades recorded yet.";
        row.appendChild(cell);
        tableBody.appendChild(row);
        return;
    }

    grades.forEach((grade) => {
        const row = document.createElement("tr");
        addCell(row, grade.studentId);
        addCell(row, grade.studentName);
        addCell(row, grade.className);
        addCell(row, grade.subject);
        addCell(row, `${grade.assessment}%`);
        addCell(row, `${grade.examination}%`);
        addCell(row, `${grade.overall}%`);
        tableBody.appendChild(row);
    });
}

function refreshRegistry() {
    updateOptions();
    displayStudents();
    displayAdminAcademicMatrix();

    const count = document.getElementById("totalStudents");
    if (count) {
        count.textContent = students.length;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const logoutBtn = document.getElementById("adminLogoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("student2_authToken");
            window.location.href = "login.html";
        });
    }

    if (document.getElementById("registry")) {
        if (registryIsAdmin()) {
            const stored = loadData("schoolStudents");
            if (stored.length === 0) {
                students = [...INITIAL_STUDENTS];
                saveData();
            } else {
                students = stored;
            }
            refreshRegistry();
            document.getElementById("registryContent").hidden = false;
        } else {
            document.getElementById("registryMessage").textContent =
                "Administrator login required. Please sign in via Portal Login as Admin.";
        }
    }
});
