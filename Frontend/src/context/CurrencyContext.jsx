import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
const [currency, setCurrency] = useState(
localStorage.getItem("currency") || null
);


useEffect(() => {
    const detectCurrency = async () => {
        // Manual selection already saved hai
        if (localStorage.getItem("currency")) {
            return;
        }

        try {
            const response = await axios.get(
                `${import.meta.env.VITE_BACKEND_URL}/api/currency`
            );

            if (response.data.success) {
                setCurrency(response.data.currency);
            } else {
                setCurrency("USD");
            }
        } catch (error) {
            console.error("Currency Detection Error:", error);
            setCurrency("USD");
        }
    };

    detectCurrency();
}, []);

useEffect(() => {
    if (currency) {
        localStorage.setItem("currency", currency);
    }
}, [currency]);

const changeCurrency = (newCurrency) => {
    if (newCurrency !== "INR" && newCurrency !== "USD") {
        return;
    }

    setCurrency(newCurrency);
};

return (
    <CurrencyContext.Provider
        value={{
            currency,
            changeCurrency,
        }}
    >
        {children}
    </CurrencyContext.Provider>
);


};

export const useCurrency = () => {
return useContext(CurrencyContext);
};
