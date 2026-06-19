const billInput = document.querySelector("#bill");
const customTipInput = document.querySelector("#customTip");
const peopleInput = document.querySelector("#people");

const calculateBtn = document.querySelector("#calc-btn");
const resetBtn = document.querySelector("#reset-btn");

const tipAmountDisplay = document.querySelector("#tip-amount");
const totalAmountDisplay = document.querySelector("#total");
const perPersonDisplay = document.querySelector("#per-son");

const tipBtns = document.querySelectorAll(".tip-btn");

let selectedTip = 0;

// Select tip percentage
tipBtns.forEach(button => {
    button.addEventListener("click", () => {
        tipBtns.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        selectedTip = Number(button.dataset.tip);

        customTipInput.value = "";
    });
});

// Calculate tip
calculateBtn.addEventListener("click", calculateTip);

function calculateTip() {
    const bill = parseFloat(billInput.value);
    const customTip = parseFloat(customTipInput.value);
    const people = parseInt(peopleInput.value);

    if (isNaN(bill) || bill <= 0) {
        alert("Please enter a valid bill amount");
        return;
    }

    if (isNaN(people) || people < 1) {
        alert("Number of people must be at least 1");
        return;
    }

    let tipPercentage;

    if (!isNaN(customTip) && customTip > 0) {
        tipPercentage = customTip;
    } else {
        tipPercentage = selectedTip;
    }

    if (!tipPercentage) {
        alert("Please select or enter a tip percentage");
        return;
    }

    const tipAmount = bill * (tipPercentage / 100);
    const totalAmount = bill + tipAmount;
    const perPerson = totalAmount / people;

    tipAmountDisplay.textContent = `₦${tipAmount.toFixed(2)}`;
    perPersonDisplay.textContent = `₦${perPerson.toFixed(2)}`;
    totalAmountDisplay.value = `₦${totalAmount.toFixed(2)}`;
}

// Reset
resetBtn.addEventListener("click", () => {
    billInput.value = "";
    customTipInput.value = "";
    peopleInput.value = 1;

    tipAmountDisplay.textContent = "₦0.00";
    perPersonDisplay.textContent = "₦0.00";
    totalAmountDisplay.value = "";

    selectedTip = 0;

    tipButtons.forEach(btn => btn.classList.remove("active"));

    

});