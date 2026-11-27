import {
    convertCurrency,
    formatCurrency,
} from "./utils/currency.js";

const usdPrice = 100;

const inrPrice = convertCurrency(usdPrice, "USD", "INR");

console.log("USD:", formatCurrency(usdPrice, "USD"));

console.log("INR:", formatCurrency(inrPrice, "INR"));