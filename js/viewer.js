/*
  Group Assignment: CIT2011 - Web Programming
  Chosen School: St. Theresa Preparatory School (61 1/2 Deanery Road, Kingston 3, Jamaica)
  Module: Read-Only Universal Search & Reporting Viewer
  Group Members:

  Shanice Dubidad - 2404838 - Lab time Thursday @1-3
  Cardia Brady - 2401424 - Lab time: Thursday @ 1-3
  Javel Linton - 2505276 -  Lab time: Thursday @ 1-3
  Javarie Williams - 2106846 -  Lab time: Thursday @ 1-3
  Jayden Smith - 2508195  -  Lab time: Thursday @ 1-3

*/
function getJSON(key) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : [];
    } catch (error) {
        return [];
    }
}

function renderViewerTable() {
    const tbody = document.getElementById("viewerTableBody");
    if (!tbody) return;

    const search = document.getElementById("viewerSearch").value.trim().toLowerCase();
    const gradeFilter = document.getElementById("viewerGradeFilter").value;
    const feeFilter = document.getElementById("viewerFeeFilter").value;

    const students = getJSON("schoolStudents");
    const grades = getJSON("schoolGrades");
    const fees = getJSON("schoolFees");

    tbody.innerHTML = "";

    students.forEach((student) => {
        const fullName = student.name || `${student.firstName || ""} ${student.lastName || ""}`.trim();
        const gradeName = student.className || (student.gradeLevel ? `Grade ${student.gradeLevel}` : "");
        const semester = student.semester || "2026/27 - Semester 1";

        const studentGrades = grades.filter((g) => g.studentId === student.id);
        const avgText =
            studentGrades.length > 0
                ? (studentGrades.reduce((sum, g) => sum + Number(g.overall || 0), 0) / studentGrades.length).toFixed(2) + "%"
                : "No grades";

        const feeRecord = fees.find((f) => f.studentId === student.id) || { tuition: 50000, paid: 0 };
        const balance = feeRecord.tuition - feeRecord.paid;
        const status =
            feeRecord.paid >= feeRecord.tuition ? "Paid" : feeRecord.paid > 0 ? "Pending" : "Outstanding";

        const matchesSearch =
            student.id.toLowerCase().includes(search) || fullName.toLowerCase().includes(search);
        const matchesGrade = gradeFilter === "" || gradeName === gradeFilter;
        const matchesFee = feeFilter === "" || status === feeFilter;

        if (matchesSearch && matchesGrade && matchesFee) {
            const row = tbody.insertRow();
            row.insertCell().textContent = student.id;
            row.insertCell().textContent = fullName;
            row.insertCell().textContent = gradeName;
            row.insertCell().textContent = semester;
            row.insertCell().textContent = avgText;
            row.insertCell().textContent = `JMD $${Number(balance).toLocaleString()}`;

            const statusCell = row.insertCell();
            statusCell.textContent = status;
            statusCell.className = status.toLowerCase();
        }
    });

    if (tbody.rows.length === 0) {
        const row = tbody.insertRow();
        const cell = row.insertCell();
        cell.colSpan = 7;
        cell.textContent = "No matching student records found.";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const searchEl = document.getElementById("viewerSearch");
    const gradeEl = document.getElementById("viewerGradeFilter");
    const feeEl = document.getElementById("viewerFeeFilter");
    const printBtn = document.getElementById("viewerPrintBtn");

    if (searchEl) searchEl.addEventListener("input", renderViewerTable);
    if (gradeEl) gradeEl.addEventListener("change", renderViewerTable);
    if (feeEl) feeEl.addEventListener("change", renderViewerTable);
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    renderViewerTable();
});
