const amountInput = document.getElementById("amount");
const conversionSelect = document.getElementById("conversion");
const result = document.getElementById("result");

function convert(amount, conversion) {
  if (conversion === "kmToMiles") {
    return amount / 1.609344;
  } else if (conversion === "milesToKm") {
    return amount * 1.609344;
  } else if (conversion === "kgToPounds") {
    return amount / 0.45359237;
  } else if (conversion === "poundsToKg") {
    return amount * 0.45359237;
  } else if (conversion === "cToF") {
    return (amount * 9) / 5 + 32;
  } else if (conversion === "fToC") {
    return ((amount - 32) * 5) / 9;
  }
}

document.getElementById("convertButton").addEventListener("click", function () {
  if (amountInput.value === "") {
    result.textContent = "Please enter an amount.";
    return;
  }

  const amount = Number(amountInput.value);
  const answer = convert(amount, conversionSelect.value);
  result.textContent = "Result: " + answer.toFixed(2);
});
