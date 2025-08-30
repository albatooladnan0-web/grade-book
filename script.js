let grades = [];

const nameInput = document.getElementById("studentName");
const gradeInput = document.getElementById("studentGrade");
const gradeList = document.getElementById("gradeList");
const averageDisplay = document.getElementById("averageDisplay");
const addBtn = document.getElementById("addBtn");
const resetBtn = document.getElementById("resetBtn");
const exportBtn = document.getElementById("exportBtn");

addBtn.addEventListener("click", addGrade);
resetBtn.addEventListener("click", resetGrades);
exportBtn.addEventListener("click", exportToCSV);

window.onload = () => {
  const saved = localStorage.getItem("grades");
  if (saved) {
    grades = JSON.parse(saved);
    updateGradeList();
    updateAverage();
  }
};

function addGrade() {
  const name = nameInput.value.trim();
  const grade = parseFloat(gradeInput.value);

  if (!name || isNaN(grade) || grade < 0 || grade > 100) {
    alert("يرجى إدخال اسم صحيح ودرجة بين 0 و 100.");
    return;
  }

  grades.push({ name, grade });
  localStorage.setItem("grades", JSON.stringify(grades));

  nameInput.value = "";
  gradeInput.value = "";

  updateGradeList();
  updateAverage();
}

function updateGradeList() {
  gradeList.innerHTML = "";

  grades.forEach(({ name, grade }) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${name}</td>
      <td style="color:${grade < 50 ? 'red' : 'black'}">${grade}</td>
    `;
    gradeList.appendChild(row);
  });
}

function updateAverage() {
  if (grades.length === 0) {
    averageDisplay.textContent = "📊 المتوسط: 0";
    return;
  }

  const total = grades.reduce((sum, g) => sum + g.grade, 0);
  const avg = total / grades.length;
  averageDisplay.textContent = `📊 المتوسط: ${avg.toFixed(2)}`;
}

function resetGrades() {
  if (!confirm("هل أنت متأكد من إعادة تعيين جميع البيانات؟")) return;

  grades = [];
  localStorage.removeItem("grades");
  gradeList.innerHTML = "";
  averageDisplay.textContent = "📊 المتوسط: 0";
}

function exportToCSV() {
  if (grades.length === 0) {
    alert("لا توجد بيانات لتصديرها.");
    return;
  }

  let csvContent = "\uFEFFاسم الطالب,الدرجة\n";
  grades.forEach(({ name, grade }) => {
    csvContent += `${name},${grade}\n`;
  });

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "دفتر_الدرجات.csv";
  link.click();
}