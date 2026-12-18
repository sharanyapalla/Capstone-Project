
require("dotenv").config();

const mongoose = require("mongoose");
const Resource = require("./models/Resourcemodel");

const resources = [
    {
        title: "Free Legal Aid for Women",
        category: "Rights",
        description: "Women are eligible to seek free legal services through Legal Services Authorities in India, irrespective of their financial status.",
        websiteLink: "https://nalsa.gov.in/womens-assistance/"
    },
    {
        title: "Workplace Sexual Harassment Awareness",
        category: "Rights",
        description: "Learn about prevention of sexual harassment at the workplace and available awareness resources for women.",
        websiteLink: "https://nalsa.gov.in/womens-assistance/"
    },
    {
        title: "Mission Shakti Scheme",
        category: "Scheme",
        description: "Government initiative focused on women's safety, security and empowerment through support services and welfare programmes.",
        websiteLink: "https://missionshakti.wcd.gov.in/"
    },
    {
        title: "One Stop Centre Scheme",
        category: "Scheme",
        description: "Provides women affected by violence with medical, legal, police, counselling and temporary shelter support.",
        websiteLink: "https://www.wcd.gov.in/women/one-stop-centre-header"
    },
    {
        title: "Women Helpline",
        category: "Helpline",
        description: "A toll-free 24-hour helpline connecting women in distress with emergency services and support institutions.",
        contactNumber: "181",
        websiteLink: "https://www.wcd.gov.in/public/women/help"
    },
    {
        title: "National Legal Aid Helpline",
        category: "Helpline",
        description: "Contact the National Legal Services Authority for guidance and assistance regarding free legal services.",
        contactNumber: "15100",
        websiteLink: "https://nalsa.gov.in/womens-assistance/"
    },
    {
        title: "National Legal Services Authority",
        category: "Organization",
        description: "A national authority that provides free legal services and promotes access to justice for eligible people, including women.",
        websiteLink: "https://nalsa.gov.in/"
    },
    {
        title: "Ministry of Women and Child Development",
        category: "Organization",
        description: "Government ministry responsible for policies and programmes relating to women's development and child welfare.",
        websiteLink: "https://www.wcd.gov.in/"
    }
];

async function seedResources() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        for (const item of resources) {
            await Resource.updateOne(
                { title: item.title },
                { $setOnInsert: item },
                { upsert: true }
            );
        }

        console.log("8 sample resources added or already exist.");
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedResources();
