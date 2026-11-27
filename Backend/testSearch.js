// Step 1: Import dotenv package
import dotenv from "dotenv";

// Step 2: Load environment variables from .env file
dotenv.config();

// Step 3: Import searchAnalyzer function
import searchAnalyzer from "./utils/searchAnalyzer.js";


// Step 4: Create an asynchronous function for testing
const testGeminiSearch = async () => {

    try {

        // Step 5: User ki search query
        const userQuery = "Show me stylish black watches for women under 3000";


        // Step 6: Call searchAnalyzer function
        const searchResult = await searchAnalyzer(userQuery);


        // Step 7: Display original user query
        console.log("Original User Query:");

        console.log(userQuery);


        // Step 8: Display Gemini analysis result
        console.log("\nGemini Search Analysis Result:");


        // Step 9: Convert JavaScript object into readable JSON
        console.log(JSON.stringify(searchResult, null, 2));


    } catch (error) {

        // Step 10: Handle errors
        console.error("Gemini Search Testing Failed:");

        console.error(error.message);

    }

};


// Step 11: Execute testing function
testGeminiSearch();