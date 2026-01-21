const currencyFirstEl = document.getElementById("currency-first");
const worthFirstEl = document.getElementById("worth-first");

const currencySecondEl = document.getElementById("currency-second");
const worthSecondEl = document.getElementById("worth-second");

const exhangeRateEl = document.getElementById("exchange-rate");

updateRate();

function updateRate() {
  fetch(
    `https://v6.exchangerate-api.com/v6/85fec803c5834528b4f60d27/latest/${currencyFirstEl.value}`
  )
    .then((res) => res.json())
    .then((data) => {
      const convRate = data.conversion_rates[currencySecondEl.value];

      const tConvRate = convRate * worthFirstEl.value;
      if (tConvRate - parseInt(tConvRate) > 0) {    // or, Math.floor(),
        worthSecondEl.value = tConvRate.toFixed(3);
      }
      else {
        worthSecondEl.value = tConvRate;
      }

      exhangeRateEl.innerText = `1 ${currencyFirstEl.value} = ${convRate + " " + currencySecondEl.value}`;
    });
}

currencyFirstEl.addEventListener("change", updateRate);

currencySecondEl.addEventListener("change", updateRate);

worthFirstEl.addEventListener("input", updateRate);
