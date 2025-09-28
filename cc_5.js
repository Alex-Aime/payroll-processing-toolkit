let employees = [
    {name: "sara", hourlyRate: 18, hoursWorked: 25},
    {name: "tommy", hourlyRate: 27, hoursWorked: 33},
    {name: "nisha", hourlyRate: 14, hoursWorked: 52},
    {name: "didi", hourlyRate: 50, hoursWorked: 17}
]
function calculateBasePay(rate, hours) {
    let regularHours = hours > 40 ? 40 : hours
    return rate * regularHours;


}
console.log(calculateBasePay(18, 45))

function calculateOvertimePay(rate, hours) {
    let overtimeHours = hours < 40 ? 40: hours
    return rate * (overtimeHours * 1.5);
}
console.log(calculateOvertimePay(18, 53))

function calculateTaxes(grossPay) {
    let netPay = grossPay * .15
    return netPay;
}
console.log(calculateTaxes(1200))
