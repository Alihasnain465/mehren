// grade.ts

// کل نمبر
const totalMarks: number = 500;

// حاصل کردہ نمبر
const obtainedMarks: number = 375;

// فیصد نکالیں
const percentage: number = (obtainedMarks / totalMarks) * 100;

// گریڈ معلوم کریں
let grade: string;

if (percentage >= 80) {
  grade = "A+";
} else if (percentage >= 70) {
  grade = "A";
} else if (percentage >= 60) {
  grade = "B";
} else if (percentage >= 50) {
  grade = "C";
} else {
  grade = "Fail";
}

// نتائج دکھائیں
console.log("=== Grade Calculator ===");
console.log("کل نمبر:", totalMarks);
console.log("حاصل کردہ نمبر:", obtainedMarks);
console.log("فیصد:", percentage.toFixed(2) + "%");
console.log("گریڈ:", grade);