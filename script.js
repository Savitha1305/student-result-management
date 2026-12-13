
let students = [
    {
        name: "Rahul Sharma",
        roll: "101",
        english: 85,
        maths: 90,
        science: 88
    },
    {
        name: "Priya Kumar",
        roll: "102",
        english: 75,
        maths: 82,
        science: 79
    },
    {
        name: "Amit Singh",
        roll: "103",
        english: 35,
        maths: 42,
        science: 38
    }
];

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");

function getGrade(percentage) {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B";
    if (percentage >= 60) return "C";
    if (percentage >= 50) return "D";
    return "F";
}

function renderStudents(list = students) {
    studentTable.innerHTML = "";

    list.forEach((student) => {
        const total = student.english + student.maths + student.science;
        const percentage = (total / 300 * 100).toFixed(2);

        const passed =
            student.english >= 35 &&
            student.maths >= 35 &&
            student.science >= 35;

        const grade = passed ? getGrade(Number(percentage)) : "F";
        const status = passed ? "Pass" : "Fail";

        const row = document.createElement("tr");

        [
            student.name,
            student.roll,
            student.english,
            student.maths,
            student.science,
            total,
            percentage + "%",
            grade,
            status
        ].forEach((value) => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            students = students.filter(
                (item) => item.roll !== student.roll
            );
            renderStudents();
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentTable.appendChild(row);
    });

    updateSummary();
}

function updateSummary() {
    const passedCount = students.filter((student) =>
        student.english >= 35 &&
        student.maths >= 35 &&
        student.science >= 35
    ).length;

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("passedStudents").textContent =
        passedCount;

    document.getElementById("failedStudents").textContent =
        students.length - passedCount;
}

studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const roll = document.getElementById("rollNumber").value.trim();

    const english = Number(document.getElementById("english").value);
    const maths = Number(document.getElementById("maths").value);
    const science = Number(document.getElementById("science").value);

    if (!name || !roll) {
        alert("Please enter student name and roll number.");
        return;
    }

    if (students.some((student) => student.roll === roll)) {
        alert("This roll number already exists.");
        return;
    }

    students.push({
        name,
        roll,
        english,
        maths,
        science
    });

    studentForm.reset();
    renderStudents();
});

searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase();

    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(searchValue) ||
        student.roll.toLowerCase().includes(searchValue)
    );

    renderStudents(filteredStudents);
});

renderStudents();
