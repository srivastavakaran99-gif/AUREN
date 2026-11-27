const EXCHANGE_RATES = {
USD: 1,
INR: 90,
};

export const convertCurrency = (amount, fromCurrency, toCurrency) => {
if (typeof amount !== "number" || !Number.isFinite(amount)) {
throw new Error("Invalid amount");
}


const fromRate = EXCHANGE_RATES[fromCurrency];
const toRate = EXCHANGE_RATES[toCurrency];

if (!fromRate || !toRate) {
    throw new Error("Unsupported currency");
}

const amountInUSD = amount / fromRate;

const convertedAmount = amountInUSD * toRate;

return Number(convertedAmount.toFixed(2));


};

export const formatCurrency = (amount, currency) => {
return new Intl.NumberFormat(
currency === "INR" ? "en-IN" : "en-US",
{
style: "currency",
currency,
}
).format(amount);
};
