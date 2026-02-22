let employees = [
    {name: "Darrell Jones", hourlyRate: 25.00, hoursWorked: 40},
    {name: "Sarah Smith", hourlyRate: 30.00, hoursWorked: 35},
    {name: "John Johnson", hourlyRate: 20.00, hoursWorked: 45}
];

function calculateBasePay(rate, hours) {
    const regularHours = Math.min(hours, 40);
    return rate * regularHours;
}

function calculateOvertimePay(rate, hours) {
    const overtimeHours = Math.max(0, hours - 40);
    return rate * 1.5 * overtimeHours;
}

function calculateTaxes(grossPay) {
    return grossPay * 0.15; // Flat tax rate of 15%
}

function processPayroll(employees) {
    const {name, hourlyRate, hoursWorked} = employees;

    const basePay = calculateBasePay(hourlyRate, hoursWorked);
    const overtimePay = calculateOvertimePay(hourlyRate, hoursWorked);
    const grossPay = basePay + overtimePay;
    const taxes = calculateTaxes(grossPay);
    const netPay = grossPay - taxes;

    return {
        name,
        basePay: parseFloat(basePay.toFixed(2)),
        overtimePay: parseFloat(overtimePay.toFixed(2)),
        grossPay: parseFloat(grossPay.toFixed(2)),
        taxes: parseFloat(taxes.toFixed(2)),
        netPay: parseFloat(netPay.toFixed(2))
    };
}

employees.forEach(employee => {
    const payroll = processPayroll(employee);
    console.log(`\nEmployee Name: ${payroll.name}`);
    console.log(`Base Pay: $${payroll.basePay.toFixed(2)}`);
    console.log(`Overtime Pay: $${payroll.overtimePay.toFixed(2)}`);
    console.log(`Gross Pay: $${payroll.grossPay.toFixed(2)}`);
    console.log(`Taxes (15% Tax Rate): $${payroll.taxes.toFixed(2)}`);
    console.log(`Net Pay: $${payroll.netPay.toFixed(2)}`);
});
