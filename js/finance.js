/*
  Group Assignment: CIT2011 - Web Programming
  Chosen School: St. Theresa Preparatory School (61 1/2 Deanery Road, Kingston 3, Jamaica)
  Module: Financial Accounting & Reporting Engineer (Student 5)
  Group Members:
  
  Shanice Dubidad - 2404838 - Lab time Thursday @1-3
  Cardia Brady - 2401424 - Lab time: Thursday @ 1-3
  Javel Linton - 2505276 -  Lab time: Thursday @ 1-3
  Javarie Williams - 2106846 -  Lab time: Thursday @ 1-3
  Jayden Smith - 2508195  -  Lab time: Thursday @ 1-3

*/
const defaultStudents = [
    { id: "ST001", name: "John Brown", className: "Grade 1" },
    { id: "ST002", name: "Mary Smith", className: "Grade 2" },
    { id: "ST003", name: "David Green", className: "Grade 4" },
    { id: "ST004", name: "Sarah White", className: "Grade 5" },
    { id: "ST005", name: "Peter James", className: "Grade 6" }
];

const DEFAULT_TUITION = 50000;

function getStoredStudents() {
    const raw = localStorage.getItem("schoolStudents");
    if (!raw) {
        localStorage.setItem("schoolStudents", JSON.stringify(defaultStudents));
        return [...defaultStudents];
    }
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...defaultStudents];
    } catch (error) {
        console.error("Failed to parse student records:", error);
        return [...defaultStudents];
    }
}

function getStoredFees() {
    const raw = localStorage.getItem("schoolFees");
    if (!raw) {
        return [];
    }
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("Failed to parse financial records:", error);
        return [];
    }
}

let financeStudents = getStoredStudents();
let fees = getStoredFees();

function syncFeeRecords() {
    financeStudents = getStoredStudents();
    financeStudents.forEach((student) => {
        const fullName = student.name || `${student.firstName || ""} ${student.lastName || ""}`.trim();
        const grade = student.className || (student.gradeLevel ? `Grade ${student.gradeLevel}` : "");
        const existing = fees.find((fee) => fee.studentId === student.id);

        if (!existing) {
            fees.push({
                studentId: student.id,
                name: fullName,
                className: grade,
                tuition: DEFAULT_TUITION,
                paid: 0
            });
        } else {
            existing.name = fullName;
            existing.className = grade;
        }
    });
    saveFees();
}

function saveFees() {
    localStorage.setItem("schoolFees", JSON.stringify(fees));
}

function populateStudentDropdown() {
    const studentSelect = document.getElementById("feeStudent");
    if (!studentSelect) return;

    studentSelect.innerHTML = '<option value="">Select a student</option>';
    financeStudents.forEach((student) => {
        const fullName = student.name || `${student.firstName || ""} ${student.lastName || ""}`.trim();
        const option = document.createElement("option");
        option.value = student.id;
        option.textContent = `${student.id} - ${fullName}`;
        studentSelect.appendChild(option);
    });
}

function getPaymentStatus(record) {
    if (record.paid >= record.tuition) {
        return "Paid";
    }
    if (record.paid > 0) {
        return "Pending";
    }
    return "Outstanding";
}

function formatCurrency(amount) {
    return `JMD $${Number(amount).toLocaleString()}`;
}

function displayFees() {
    const tableBody = document.getElementById("financeTable");
    const searchInput = document.getElementById("financeSearch");
    const statusSelect = document.getElementById("statusFilter");

    if (!tableBody || !searchInput || !statusSelect) return;

    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedStatus = statusSelect.value;

    tableBody.innerHTML = "";

    let totalTuition = 0;
    let totalPaid = 0;

    fees.forEach((record) => {
        const balance = record.tuition - record.paid;
        const status = getPaymentStatus(record);

        totalTuition += record.tuition;
        totalPaid += record.paid;

        const matchesSearch =
            record.name.toLowerCase().includes(searchTerm) ||
            record.studentId.toLowerCase().includes(searchTerm) ||
            record.className.toLowerCase().includes(searchTerm);

        const matchesStatus = selectedStatus === "" || status === selectedStatus;

        if (matchesSearch && matchesStatus) {
            const row = tableBody.insertRow();
            row.insertCell().textContent = record.studentId;
            row.insertCell().textContent = record.name;
            row.insertCell().textContent = record.className;
            row.insertCell().textContent = formatCurrency(record.tuition);
            row.insertCell().textContent = formatCurrency(record.paid);
            row.insertCell().textContent = formatCurrency(balance);

            const statusCell = row.insertCell();
            statusCell.textContent = status;
            statusCell.className = status.toLowerCase();
        }
    });

    document.getElementById("totalTuition").textContent = formatCurrency(totalTuition);
    document.getElementById("totalPaid").textContent = formatCurrency(totalPaid);
    document.getElementById("totalBalance").textContent = formatCurrency(totalTuition - totalPaid);

    if (tableBody.rows.length === 0) {
        const row = tableBody.insertRow();
        const cell = row.insertCell();
        cell.colSpan = 7;
        cell.textContent = "No financial records found.";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const paymentForm = document.getElementById("paymentForm");
    const paymentMessage = document.getElementById("paymentMessage");
    const financeSearch = document.getElementById("financeSearch");
    const statusFilter = document.getElementById("statusFilter");
    const printReportBtn = document.getElementById("printReport");

    syncFeeRecords();
    populateStudentDropdown();
    displayFees();

    if (paymentForm) {
        paymentForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const studentId = document.getElementById("feeStudent").value;
            const paymentAmount = Number(document.getElementById("paymentAmount").value);
            const record = fees.find((fee) => fee.studentId === studentId);

            if (!record || !Number.isFinite(paymentAmount) || paymentAmount <= 0) {
                paymentMessage.textContent = "Please select a student and enter a valid payment amount.";
                paymentMessage.className = "error";
                return;
            }

            if (record.paid + paymentAmount > record.tuition) {
                const remaining = record.tuition - record.paid;
                paymentMessage.textContent = `Payment exceeds the remaining balance (${formatCurrency(remaining)}).`;
                paymentMessage.className = "error";
                return;
            }

            record.paid += paymentAmount;
            saveFees();
            displayFees();

            paymentMessage.textContent = `Payment of ${formatCurrency(paymentAmount)} recorded for ${record.name}.`;
            paymentMessage.className = "success";
            paymentForm.reset();
        });
    }

    if (financeSearch) {
        financeSearch.addEventListener("input", displayFees);
    }

    if (statusFilter) {
        statusFilter.addEventListener("change", displayFees);
    }

    if (printReportBtn) {
        printReportBtn.addEventListener("click", () => {
            window.print();
        });
    }
});
