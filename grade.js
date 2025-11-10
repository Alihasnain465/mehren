// grade.ts
// کل نمبر
var totalMarks = 500;
// حاصل کردہ نمبر
var obtainedMarks = 375;
// فیصد نکالیں
var percentage = (obtainedMarks / totalMarks) * 100;
// گریڈ معلوم کریں
var grade;
if (percentage >= 80) {
    grade = "A+";
}
else if (percentage >= 70) {
    grade = "A";
}
else if (percentage >= 60) {
    grade = "B";
}
else if (percentage >= 50) {
    grade = "C";
}
else {
    grade = "Fail";
}
// نتائج دکھائیں
console.log("=== Grade Calculator ===");
console.log("کل نمبر:", totalMarks);
console.log("حاصل کردہ نمبر:", obtainedMarks);
console.log("فیصد:", percentage.toFixed(2) + "%");
console.log("گریڈ:", grade);
