const EXCHANGE_RATES = {
    USD: 1,
    INR: 90,
};

export const convertCurrency = (amount, currency) => {
    const rate = EXCHANGE_RATES[currency];

    if (typeof amount !== "number" || !Number.isFinite(amount)) {
        return 0;
    }

    if (!rate) {
        return amount;
    }

    return Number((amount * rate).toFixed(2));
};

export const formatCurrency = (amount, currency) => {
    const convertedAmount = convertCurrency(amount, currency);

    return new Intl.NumberFormat(
        currency === "INR" ? "en-IN" : "en-US",
        {
            style: "currency",
            currency,
        }
    ).format(convertedAmount);
};