let employees = [
    {name: "sara", hourlyRate: 18, hoursWorked: 25},
    {name: "tommy", hourlyRate: 27, hoursWorked: 33},
    {name: "nisha", hourlyRate: 14, hoursWorked: 52},
    {name: "didi", hourlyRate: 50, hoursWorked: 17}
]
// function that returns pay for up to only 40 hours
function calculateBasePay(rate, hours) {
    let regularHours = hours > 40 ? 40 : hours
    return rate * regularHours;


}
console.log(calculateBasePay(18, 45))

// function that returns 1.5x rate for hours over 40
function calculateOvertimePay(rate, hours) {
    if (hours > 40) {
        let overtimeHours = hours - 40
        return overtimeHours * (rate * 1.5);
}
    else
        return 0;
}
console.log(calculateOvertimePay(12, 33))

// function that returns grosspay
function calculateTaxes(grossPay) {
    return grossPay * .15;
}
console.log(calculateTaxes(1200))

// function that returns an object
function processPayRoll(employee) {
    const basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked)
    const overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked)
    const grossPay = overtimePay + basePay
    const taxes = calculateTaxes(grossPay)
    const netPay = grossPay - taxes

    return {
    name: employee.name,
    basePay: basePay,
    overtimePay: overtimePay,
    grossPay: grossPay,
    netPay: netPay  
}

}
let employee_1 = {name: "nisha", hourlyRate: 14, hoursWorked: 52}
console.log(processPayRoll(employee_1))

// payroll for each employee
employees.forEach(em => console.log(processPayRoll(em)));