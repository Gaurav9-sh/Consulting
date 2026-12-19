import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { ensureAtlasSrvDns } from "../src/lib/mongodb";
import Admin from "../src/models/Admin";
import Service from "../src/models/Service";
import Project from "../src/models/Project";
import Client from "../src/models/Client";
import Testimonial from "../src/models/Testimonial";
import Blog from "../src/models/Blog";
import Enquiry from "../src/models/Enquiry";
import SiteSettings from "../src/models/SiteSettings";
import {
  DEFAULT_BLOGS,
  DEFAULT_CLIENTS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from "../src/lib/default-data";

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.resolve(process.cwd(), ".env.local"));
loadEnvFile(path.resolve(process.cwd(), ".env"));

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is required in .env.local or .env");
  }

  await ensureAtlasSrvDns(uri);
  await mongoose.connect(uri);
  console.log("Connected to MongoDB for seeding...");

  // 1. Site Settings
  const existingSettings = await SiteSettings.findOne();
  if (!existingSettings) {
    await SiteSettings.create(DEFAULT_SITE_SETTINGS);
    console.log("Seeded SiteSettings.");
  }

  // 2. Services (upsert by slug)
  for (const service of DEFAULT_SERVICES) {
    await Service.findOneAndUpdate(
      { slug: service.slug },
      { $setOnInsert: service },
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded/verified ${DEFAULT_SERVICES.length} services.`);

  // 3. Projects (upsert by slug)
  for (const project of DEFAULT_PROJECTS) {
    await Project.findOneAndUpdate(
      { slug: project.slug },
      { $setOnInsert: project },
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded/verified ${DEFAULT_PROJECTS.length} projects.`);

  // 4. Clients
  const clientCount = await Client.countDocuments();
  if (clientCount === 0) {
    await Client.insertMany(DEFAULT_CLIENTS);
    console.log(`Seeded ${DEFAULT_CLIENTS.length} clients.`);
  }

  // 5. Testimonials
  const testimonialCount = await Testimonial.countDocuments();
  if (testimonialCount === 0) {
    await Testimonial.insertMany(DEFAULT_TESTIMONIALS);
    console.log(`Seeded ${DEFAULT_TESTIMONIALS.length} testimonials.`);
  }

  // 6. Blogs
  for (const post of DEFAULT_BLOGS) {
    await Blog.findOneAndUpdate(
      { slug: post.slug },
      { $setOnInsert: post },
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded/verified ${DEFAULT_BLOGS.length} blog articles.`);

  // 7. Sample Enquiries (if empty) for admin dashboard analytics
  const enquiryCount = await Enquiry.countDocuments();
  if (enquiryCount === 0) {
    const now = Date.now();
    await Enquiry.insertMany([
      {
        fullName: "Karan Malhotra",
        mobile: "+91 98111 23456",
        email: "karan@urbanbowl.in",
        city: "New Delhi",
        businessType: "New QSR Startup",
        projectBudget: "₹25L – ₹50L",
        message: "Planning a 350 sq. ft. gourmet rice-bowl QSR flagship in South Delhi.",
        status: "New",
        source: "homepage",
        createdAt: new Date(now - 1000 * 60 * 60 * 5),
      },
      {
        fullName: "Sneha Iyer",
        mobile: "+91 98450 67890",
        email: "sneha@brewandcrumb.com",
        city: "Bengaluru",
        businessType: "Cafe / Bakery",
        projectBudget: "₹50L – ₹1Cr",
        message: "Need menu optimization and central kitchen planning for 3 cafe outlets.",
        status: "Contacted",
        adminNotes: "Discovery call scheduled for Thursday 3 PM.",
        source: "services/build",
        createdAt: new Date(now - 1000 * 60 * 60 * 24 * 3),
      },
      {
        fullName: "Devansh Patel",
        mobile: "+91 98250 11223",
        email: "devansh@patelfoods.co",
        city: "Ahmedabad",
        businessType: "Franchise Expansion",
        projectBudget: "₹1Cr+",
        message: "Looking to convert our 4 profitable outlets into a FOFO franchise network.",
        status: "In Progress",
        adminNotes: "Reviewing store P&Ls for unit economics model.",
        source: "services/scale",
        createdAt: new Date(now - 1000 * 60 * 60 * 24 * 12),
      },
      {
        fullName: "Zaid Al-Harthi",
        mobile: "+971 50 441 8821",
        email: "zaid@desertplate.ae",
        city: "Dubai, UAE",
        businessType: "International Food Brand",
        projectBudget: "₹1Cr+",
        message: "Expanding our modern Indian tapas dining concept into Mumbai and Dubai.",
        status: "Converted",
        adminNotes: "Signed Build + Go-To-Market retainer.",
        source: "partners",
        createdAt: new Date(now - 1000 * 60 * 60 * 24 * 25),
      },
    ]);
    console.log("Seeded sample enquiries.");
  }

  // 8. Admin User (if ADMIN_EMAIL & ADMIN_PASSWORD set)
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    const existingAdmin = await Admin.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(adminPassword, 12);
      await Admin.create({
        name: "Super Admin",
        email: adminEmail,
        passwordHash,
        role: "super_admin",
      });
      console.log(`Created admin user: ${adminEmail}`);
    }
  }

  await mongoose.disconnect();
  console.log("Database seed completed successfully.");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
