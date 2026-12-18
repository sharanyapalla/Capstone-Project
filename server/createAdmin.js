
require("dotenv").config();

const mongoose = require("mongoose");
const Admin = require("./models/admin");

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const existingAdmin = await Admin.findOne({
            email: "admin@womensupport.com"
        });

        if (existingAdmin) {
            console.log("Admin account already exists");
        } else {
            await Admin.create({
                name: "Portal Admin",
                email: "admin@womensupport.com",
                password: "Admin@12345",
                role: "admin"
            });

            console.log("Admin account created successfully");
        }

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();
