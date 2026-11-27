const detectCountry = (req) => {
    const country = req.headers["cf-ipcountry"];

    if (country === "IN") {
        return "INR";
    }

    return "USD";
};

export default detectCountry;