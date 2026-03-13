function calculateGrade() {
const sub1 = Number(document.getElementById('subject1').value);
const sub2 = Number(document.getElementById('subject2').value);
const sub3 = Number(document.getElementById('subject3').value);
if (isNaN(sub1) || isNaN(sub2) || isNaN(sub3) || sub1 === "" || sub2 === "" || sub3 === "") {
        document.getElementById('averageDisplay').innerHTML = "Invalid input";
        document.getElementById('gradeDisplay').innerHTML = "";
        return;
    }
    let average = (sub1 + sub2 + sub3)/ 3;

  let grade;
  if (average >= 90) {
    grade = "A";
  } else if (average >= 80 && average <= 89) {
    grade = "B";
  } else if (average >= 70 && average <= 79) {
    grade = "C";
  } else if (average >= 60 && average <= 69) {
    grade = "D";
  } else {
    grade = "F";
  }

 document.getElementById("average").innerHTML = `Average Score: ${average}`;
    document.getElementById("grade").innerHTML = `Grade: ${grade}`;
}