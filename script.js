const BASE_URL = "https://api.exchangerate-api.com/v4/latest";

let fromCurrency = document.querySelector("#fromCurrency");
let toCurrency = document.querySelector("#toCurrency");
let btn = document.getElementById("convertBtn");
let amount = document.getElementById("amount");
let result = document.getElementById("result");

for (let code in countryList) {
  let option1 = document.createElement("option");
  option1.value = code;
  option1.textContent = code;

  let option2 = document.createElement("option");
  option2.value = code;
  option2.textContent = code;

  fromCurrency.appendChild(option1);
  toCurrency.appendChild(option2);
}


fromCurrency.value = "USD";
toCurrency.value = "PKR";

btn.addEventListener("click", async (e) => {
  e.preventDefault();

  let finalAmount = parseFloat(amount.value);
  if (!finalAmount || finalAmount <= 0) {
    finalAmount = 1;
    amount.value = finalAmount;
  }

  try {
    let response = await fetch(`${BASE_URL}/${fromCurrency.value}`);
    let data = await response.json();

    let rate = data.rates[toCurrency.value];

    if (rate) {
      let converted = finalAmount * rate;
      result.textContent = converted.toFixed(2);
    } else {
      result.textContent = "Conversion not supported";
    }
  } catch (err) {
    console.error(err);
    result.textContent = "API Error";
  }
});
