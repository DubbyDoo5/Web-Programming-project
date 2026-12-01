/*
  Group Assignment: CIT2011 - Web Programming
  Chosen School: St. Theresa Preparatory School (61 1/2 Deanery Road, Kingston 3, Jamaica)
  Module: Instructor Workflow Specialist (Student 4)
  Group Members:

  Shanice Dubidad - 2404838 - Lab time Thursday @1-3
  Cardia Brady - 2401424 - Lab time: Thursday @ 1-3
  Javel Linton - 2505276 -  Lab time: Thursday @ 1-3
  Javarie Williams - 2106846 -  Lab time: Thursday @ 1-3
  Jayden Smith - 2508195  -  Lab time: Thursday @ 1-3

*/
// 1. SAMPLE STUDENT DATA (Aligned with St. Theresa Prep School Grades 1-6)
const sampleStudents = [
    {
        id: "ST001",
        name: "John Brown",
        className: "Grade 1",
        subjects: ["Mathematics", "Language Arts", "Science"]
    },
    {
        id: "ST002",
        name: "Mary Smith",
        className: "Grade 2",
        subjects: ["Mathematics", "Language Arts", "Social Studies"]
    },
    {
        id: "ST003",
        name: "David Green",
        className: "Grade 4",
        subjects: ["Mathematics", "Science", "Social Studies"]
    },
    {
        id: "ST004",
        name: "Sarah White",
        className: "Grade 5",
        subjects: ["Language Arts", "Science", "Social Studies"]
    },
    {
        id: "ST005",
        name: "Peter James",
        className: "Grade 6",
        subjects: ["Mathematics", "Language Arts", "Science", "Social Studies"]
    }
];

// 2. LOCAL STORAGE INITIALIZATION
if (localStorage.getItem("schoolStudents") === null) {
    localStorage.setItem("schoolStudents", JSON.stringify(sampleStudents));
}

const students = JSON.parse(localStorage.getItem("schoolStudents")) || [];
const grades = JSON.parse(localStorage.getItem("schoolGrades")) || [];

// 3. HTML ELEMENT REFERENCES
const subjectSelect = document.getElementById("subjectSelect");
const classSelect = document.getElementById("classSelect");
const loadStudentsBtn = document.getElementById("loadStudentsBtn");
const gradeTableBody = document.getElementById("gradeTableBody");
const saveGradesBtn = document.getElementById("saveGradesBtn");
const studentMessage = document.getElementById("studentMessage");
const saveMessage = document.getElementById("saveMessage");
const reportStudentSelect = document.getElementById("reportStudentSelect");
const generateReportBtn = document.getElementById("generateReportBtn");
const reportCard = document.getElementById("reportCard");

// 4. LOAD AVAILABLE SUBJECTS
function loadSubjects() {
    const allSubjects = students.flatMap(
        (student) => student.subjects || ["Mathematics", "Language Arts", "Science", "Social Studies"]
    );
    const subjects = [...new Set(allSubjects)].sort();

    subjectSelect.innerHTML = '<option value="">Choose a subject</option>';
    subjects.forEach((subject) => {
        const option = document.createElement("option");
        option.value = subject;
        option.textContent = subject;
        subjectSelect.appendChild(option);
    });
}

// 5. FILTER GRADES BY SUBJECT
subjectSelect.addEventListener("change", () => {
    const selectedSubject = subjectSelect.value;

    classSelect.innerHTML = '<option value="">Choose a grade</option>';
    classSelect.disabled = true;
    loadStudentsBtn.disabled = true;
    gradeTableBody.innerHTML = '<tr><td colspan="5">Select a grade.</td></tr>';
    saveGradesBtn.disabled = true;

    if (selectedSubject === "") {
        return;
    }

    const filteredStudents = students.filter((student) => {
        const studentSubjects = student.subjects || ["Mathematics", "Language Arts", "Science", "Social Studies"];
        return studentSubjects.includes(selectedSubject);
    });

    const classes = [...new Set(filteredStudents.map((student) => student.className || `Grade ${student.gradeLevel}`))].sort();

    classes.forEach((className) => {
        const option = document.createElement("option");
        option.value = className;
        option.textContent = className;
        classSelect.appendChild(option);
    });

    classSelect.disabled = false;
});

// 6. ENABLE STUDENT LOADING
classSelect.addEventListener("change", () => {
    loadStudentsBtn.disabled = classSelect.value === "";
});

// 7. LOAD FILTERED STUDENTS
let currentStudents = [];

loadStudentsBtn.addEventListener("click", () => {
    const selectedSubject = subjectSelect.value;
    const selectedClass = classSelect.value;

    currentStudents = students.filter((student) => {
        const studentSubjects = student.subjects || ["Mathematics", "Language Arts", "Science", "Social Studies"];
        const studentClass = student.className || `Grade ${student.gradeLevel}`;
        return studentSubjects.includes(selectedSubject) && studentClass === selectedClass;
    });

    displayStudents();
});

// 8. DISPLAY STUDENTS IN GRADE TABLE
function displayStudents() {
    gradeTableBody.innerHTML = "";

    if (currentStudents.length === 0) {
        gradeTableBody.innerHTML = '<tr><td colspan="5">No students found.</td></tr>';
        saveGradesBtn.disabled = true;
        return;
    }

    currentStudents.forEach((student) => {
        const fullName = student.name || `${student.firstName || ""} ${student.lastName || ""}`.trim();
        const savedGrade = grades.find(
            (grade) =>
                grade.studentId === student.id &&
                grade.subject === subjectSelect.value &&
                grade.className === classSelect.value
        );

        const assessment = savedGrade ? savedGrade.assessment : "";
        const examination = savedGrade ? savedGrade.examination : "";
        const overall = savedGrade ? savedGrade.overall : "";

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${fullName}</td>
            <td>
                <input
                    type="number"
                    class="assessment"
                    min="0"
                    max="100"
                    step="0.01"
                    value="${assessment}"
                    aria-label="Assessment grade for ${fullName}"
                >
            </td>
            <td>
                <input
                    type="number"
                    class="examination"
                    min="0"
                    max="100"
                    step="0.01"
                    value="${examination}"
                    aria-label="Examination grade for ${fullName}"
                >
            </td>
            <td class="overall">${overall === "" ? "-" : overall + "%"}</td>
        `;
        gradeTableBody.appendChild(row);
    });

    studentMessage.textContent = `${currentStudents.length} student(s) loaded successfully.`;
    saveGradesBtn.disabled = false;
}

// 9. CALCULATE OVERALL GRADE
function calculateGrade(assessment, examination) {
    const overall = assessment * 0.5 + examination * 0.5;
    return Number(overall.toFixed(2));
}

// 10. SAVE ALL GRADES
saveGradesBtn.addEventListener("click", () => {
    const rows = gradeTableBody.querySelectorAll("tr");
    const pendingGrades = [];

    for (let i = 0; i < rows.length; i++) {
        const assessmentInput = rows[i].querySelector(".assessment");
        const examinationInput = rows[i].querySelector(".examination");

        if (!assessmentInput || !examinationInput) {
            continue;
        }

        const assessment = Number(assessmentInput.value);
        const examination = Number(examinationInput.value);

        if (
            assessmentInput.value.trim() === "" ||
            examinationInput.value.trim() === "" ||
            !Number.isFinite(assessment) ||
            !Number.isFinite(examination) ||
            assessment < 0 ||
            assessment > 100 ||
            examination < 0 ||
            examination > 100
        ) {
            alert("Please enter valid grades between 0 and 100 for every student.");
            return;
        }

        const student = currentStudents[i];
        const fullName = student.name || `${student.firstName || ""} ${student.lastName || ""}`.trim();
        const overall = calculateGrade(assessment, examination);

        pendingGrades.push({
            studentId: student.id,
            studentName: fullName,
            subject: subjectSelect.value,
            className: classSelect.value,
            assessment,
            examination,
            overall
        });
    }

    pendingGrades.forEach((newGrade) => {
        const existingIndex = grades.findIndex(
            (grade) =>
                grade.studentId === newGrade.studentId &&
                grade.subject === newGrade.subject &&
                grade.className === newGrade.className
        );

        if (existingIndex !== -1) {
            grades[existingIndex] = newGrade;
        } else {
            grades.push(newGrade);
        }
    });

    localStorage.setItem("schoolGrades", JSON.stringify(grades));
    displayStudents();
    saveMessage.textContent = "All grades saved successfully!";
});

// 11. LOAD STUDENTS FOR REPORT CARD
function loadReportStudents() {
    reportStudentSelect.innerHTML = '<option value="">Choose a student</option>';
    students.forEach((student) => {
        const fullName = student.name || `${student.firstName || ""} ${student.lastName || ""}`.trim();
        const option = document.createElement("option");
        option.value = student.id;
        option.textContent = `${fullName} (${student.id})`;
        reportStudentSelect.appendChild(option);
    });
}

// 12. GENERATE STUDENT REPORT CARD
generateReportBtn.addEventListener("click", () => {
    const selectedStudentId = reportStudentSelect.value;

    if (selectedStudentId === "") {
        alert("Please select a student.");
        return;
    }

    const student = students.find((s) => s.id === selectedStudentId);
    const studentGrades = grades.filter((grade) => grade.studentId === selectedStudentId);

    if (!student || studentGrades.length === 0) {
        alert("No grades have been saved for this student.");
        reportCard.hidden = true;
        return;
    }

    const fullName = student.name || `${student.firstName || ""} ${student.lastName || ""}`.trim();
    const studentClass = student.className || `Grade ${student.gradeLevel}`;

    document.getElementById("reportId").textContent = student.id;
    document.getElementById("reportName").textContent = fullName;
    document.getElementById("reportClass").textContent = studentClass;

    const reportSubjects = document.getElementById("reportSubjects");
    reportSubjects.innerHTML = "";

    let totalOverall = 0;

    studentGrades.forEach((grade) => {
        totalOverall += grade.overall;

        const subjectDiv = document.createElement("div");
        subjectDiv.className = "report-subject";
        subjectDiv.innerHTML = `
            <h3>${grade.subject}</h3>
            <p>Grade Level: ${grade.className}</p>
            <p>Assessment: ${grade.assessment}%</p>
            <p>Examination: ${grade.examination}%</p>
            <p><strong>Overall Grade: ${grade.overall}%</strong></p>
        `;
        reportSubjects.appendChild(subjectDiv);
    });

    const average = totalOverall / studentGrades.length;
    const averageElement = document.createElement("h3");
    averageElement.style.marginTop = "16px";
    averageElement.textContent = `Overall Average: ${average.toFixed(2)}%`;
    reportSubjects.appendChild(averageElement);

    reportCard.hidden = false;
});

// 13. PRINT REPORT CARD
document.getElementById("printReportBtn").addEventListener("click", () => {
    window.print();
});

// 14. LOGOUT BUTTON
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("student2_authToken");
    window.location.href = "index.html";
});

// 15. INITIALIZE DASHBOARD
loadSubjects();
loadReportStudents();
