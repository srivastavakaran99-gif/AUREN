
import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

import Product from "./models/product.js";

dotenv.config();

// Current file directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// JSON file path
const filePath = path.join(
    __dirname,
    "data",
    "fashion_products_rated_materials.json"
);

const importProducts = async () => {
    try {
        // 1. Check MongoDB URI
        if (!process.env.MONGO_URL) {
            throw new Error("MONGO_URL is missing in .env file");
        }

        // 2. Connect MongoDB
        await mongoose.connect(process.env.MONGO_URL);

        console.log("MongoDB Connected Successfully");

        // 3. Check JSON file
        if (!fs.existsSync(filePath)) {
            throw new Error(`JSON file not found: ${filePath}`);
        }

        // 4. Read JSON file
        const file = fs.readFileSync(filePath, "utf-8");

        console.log("JSON File Size:", fs.statSync(filePath).size, "bytes");

        if (!file.trim()) {
            throw new Error("JSON file is empty");
        }

        // 5. Parse JSON
        let products;

        try {
            products = JSON.parse(file);
        } catch (error) {
            throw new Error(
                `Invalid or incomplete JSON file: ${error.message}. Please download the JSON file again.`
            );
        }

        // 6. Validate JSON structure
        if (!Array.isArray(products)) {
            throw new Error("JSON data must be an array of products");
        }

        console.log("Total Products Found:", products.length);

        if (products.length === 0) {
            throw new Error("No products available for import");
        }

        // 7. Validate required fields
        const invalidProducts = products.filter(
            (product) => !product.sku || !product.name
        );

        if (invalidProducts.length > 0) {
            throw new Error(
                `${invalidProducts.length} products have missing SKU or name`
            );
        }

        // 8. Import products in batches
        const batchSize = 500;

        let inserted = 0;
        let updated = 0;

        for (let i = 0; i < products.length; i += batchSize) {

            const batch = products.slice(i, i + batchSize);

            const operations = batch.map((product) => ({
                updateOne: {
                    filter: { sku: product.sku },
                    update: { $set: product },
                    upsert: true
                }
            }));

            const result = await Product.bulkWrite(
                operations,
                { ordered: false }
            );

            inserted += result.upsertedCount;
            updated += result.modifiedCount;

            console.log(
                `Processed ${Math.min(i + batchSize, products.length)} / ${products.length}`
            );
        }

        // 9. Final result
        console.log("\n========== IMPORT COMPLETED ==========");
        console.log("Total Products:", products.length);
        console.log("Inserted:", inserted);
        console.log("Updated:", updated);
        console.log("======================================");

    } catch (error) {
        console.error("\nIMPORT ERROR:", error.message);

    } finally {
        await mongoose.disconnect();
        console.log("MongoDB Disconnected");
    }
};

importProducts();

