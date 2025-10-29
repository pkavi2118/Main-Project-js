// script.js
document.getElementById("calc").addEventListener("click", () => {
    const p = +document.getElementById("amount").value;
    const r = +document.getElementById("interest").value / 12 / 100;
    const n = +document.getElementById("years").value * 12;
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n;
    document.getElementById("emi").textContent = Monthly EMI: ₹${ emi.toFixed(2) };
    document.getElementById("total").textContent = Total Payable: ₹${ total.toFixed(2) };
});