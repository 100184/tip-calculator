const bill = document.getElementById("bill");
const people = document.getElementById("people");
const tipButtons = document.querySelectorAll(".tip-btn");
const custom = document.getElementById("custom");
const tipAmount = document.getElementById("tip-amount");
const totalAmount = document.getElementById("total-amount");
const reset = document.getElementById("reset");
const error = document.getElementById("error");

let tipValue = 0;

// Money formatter
function money(v) {
  return "€" + v.toFixed(2);
}

// Main calculation
function calculate() {
  const billValue = parseFloat(bill.value);
  const peopleValue = parseInt(people.value);

  if (!billValue || !peopleValue || peopleValue <= 0) {
    tipAmount.textContent = "€0.00";
    totalAmount.textContent = "€0.00";
    reset.disabled = true;
    error.style.display = peopleValue === 0 ? "block" : "none";
    return;
  }

  error.style.display = "none";

  const tipPerPerson = (billValue * (tipValue / 100)) / peopleValue;
  const totalPerPerson =
    (billValue + billValue * (tipValue / 100)) / peopleValue;

  tipAmount.textContent = money(tipPerPerson);
  totalAmount.textContent = money(totalPerPerson);
  reset.disabled = false;
}

// Tip button clicks
tipButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tipButtons.forEach((b) => b.classList.remove("active"));
    custom.value = "";
    btn.classList.add("active");
    tipValue = Number(btn.dataset.value);
    calculate();
  });
});

// Custom tip
custom.addEventListener("input", () => {
  tipButtons.forEach((b) => b.classList.remove("active"));
  tipValue = Number(custom.value);
  calculate();
});

// Inputs
bill.addEventListener("input", calculate);
people.addEventListener("input", calculate);

// Reset button
reset.addEventListener("click", () => {
  bill.value = "";
  people.value = "";
  custom.value = "";
  tipButtons.forEach((b) => b.classList.remove("active"));
  tipValue = 0;
  calculate();
});
