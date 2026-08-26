const amount = document.getElementById("amount");

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");

const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");

const result = document.getElementById("result");
const rateText = document.getElementById("rate");


/* Example exchange rates */
const rates = {
    USD: {
        USD: 1,
        INR: 87,
        EUR: 0.85,
        GBP: 0.74,
        JPY: 147,
        AUD: 1.53,
        CAD: 1.38
    },

    INR: {
        USD: 1 / 87,
        INR: 1,
        EUR: 0.0098,
        GBP: 0.0085,
        JPY: 1.69,
        AUD: 0.0176,
        CAD: 0.0159
    },

    EUR: {
        USD: 1.18,
        INR: 102,
        EUR: 1,
        GBP: 0.87,
        JPY: 173,
        AUD: 1.80,
        CAD: 1.62
    },

    GBP: {
        USD: 1.35,
        INR: 117,
        EUR: 1.15,
        GBP: 1,
        JPY: 199,
        AUD: 2.06,
        CAD: 1.86
    },

    JPY: {
        USD: 0.0068,
        INR: 0.59,
        EUR: 0.0058,
        GBP: 0.0050,
        JPY: 1,
        AUD: 0.0104,
        CAD: 0.0094
    },

    AUD: {
        USD: 0.65,
        INR: 56.8,
        EUR: 0.56,
        GBP: 0.49,
        JPY: 96,
        AUD: 1,
        CAD: 0.90
    },

    CAD: {
        USD: 0.72,
        INR: 62.9,
        EUR: 0.62,
        GBP: 0.54,
        JPY: 106,
        AUD: 1.11,
        CAD: 1
    }
};


/* Update flags */

function updateFlags() {

    const fromOption =
        fromCurrency.options[fromCurrency.selectedIndex];

    const toOption =
        toCurrency.options[toCurrency.selectedIndex];

    fromFlag.textContent =
        fromOption.dataset.flag;

    toFlag.textContent =
        toOption.dataset.flag;
}


/* Convert currency */

function convertCurrency() {

    const value = Number(amount.value);

    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (!value || value <= 0) {

        result.textContent =
            "Please enter a valid amount";

        rateText.textContent = "";

        return;
    }


    const exchangeRate =
        rates[from][to];

    const convertedAmount =
        value * exchangeRate;


    result.textContent =
        `${value} ${from} = ${convertedAmount.toFixed(2)} ${to}`;


    rateText.textContent =
        `1 ${from} = ${exchangeRate.toFixed(4)} ${to}`;
}


/* Currency change */

fromCurrency.addEventListener("change", () => {

    updateFlags();
    convertCurrency();

});


toCurrency.addEventListener("change", () => {

    updateFlags();
    convertCurrency();

});


/* Amount change */

amount.addEventListener("input", convertCurrency);


/* Convert button */

convertBtn.addEventListener(
    "click",
    convertCurrency
);


/* Swap */

swapBtn.addEventListener("click", () => {

    const temp =
        fromCurrency.value;

    fromCurrency.value =
        toCurrency.value;

    toCurrency.value =
        temp;

    updateFlags();

    convertCurrency();
});


/* Start */

updateFlags();
convertCurrency();