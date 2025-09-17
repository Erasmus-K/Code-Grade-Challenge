// ============================
// Challenge 1: Student Grade Generator
// ============================
function studentGrade(marks) {
  if (marks > 79) return "A";
  else if (marks >= 60) return "B";
  else if (marks >= 50) return "C";
  else if (marks >= 40) return "D";
  else return "E";
}
function runGrade() {
  const marks = parseInt(document.getElementById("marksInput").value);
  document.getElementById("gradeOutput").textContent =
    "Grade: " + studentGrade(marks);
}

// ============================
// Challenge 2: Speed Detector
// ============================
function speedDetector(speed) {
  const speedLimit = 70;
  if (speed < speedLimit) return "Ok";
  const points = Math.floor((speed - speedLimit) / 5);
  if (points > 12) return "License suspended";
  return "Points: " + points;
}
function runSpeed() {
  const speed = parseInt(document.getElementById("speedInput").value);
  document.getElementById("speedOutput").textContent =
    speedDetector(speed);
}

// ============================
// Challenge 3: Net Salary Calculator
// ============================
function calculateNetSalary(basicSalary, benefits) {
  const grossSalary = basicSalary + benefits;

  // PAYE
  let paye = 0;
  if (grossSalary <= 24000) paye = grossSalary * 0.1;
  else if (grossSalary <= 32333) paye = grossSalary * 0.25;
  else if (grossSalary <= 500000) paye = grossSalary * 0.3;
  else if (grossSalary <= 800000) paye = grossSalary * 0.325;
  else paye = grossSalary * 0.35;

  // SHIF (2.75%)
  const shif = grossSalary * 0.0275;

  // NSSF
  let nssf = 0;
  if (grossSalary <= 8000) {
    nssf = grossSalary * 0.06;
  } else if (grossSalary <= 72000) {
    nssf = 8000 * 0.06 + (grossSalary - 8000) * 0.06;
  } else {
    nssf = 8000 * 0.06 + 64000 * 0.06;
  }

  // Housing Levy (1.5%)
  const housingLevy = grossSalary * 0.015;

  // Net Salary
  const netSalary = grossSalary - (paye + shif + nssf + housingLevy);

  return {
    GrossSalary: grossSalary,
    PAYE: paye,
    SHIF: shif,
    NSSF: nssf,
    HousingLevy: housingLevy,
    NetSalary: netSalary
  };
}
function runSalary() {
  const basic = parseFloat(document.getElementById("basicSalaryInput").value);
  const benefits = parseFloat(document.getElementById("benefitsInput").value);
  const result = calculateNetSalary(basic, benefits);

  document.getElementById("salaryOutput").innerHTML =
    `Gross Salary: ${result.GrossSalary}<br>
     PAYE: ${result.PAYE}<br>
     SHIF: ${result.SHIF}<br>
     NSSF: ${result.NSSF}<br>
     Housing Levy: ${result.HousingLevy}<br>
     Net Salary: ${result.NetSalary}`;
}
