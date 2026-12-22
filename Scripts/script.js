
import { SitemapStream, streamToPromise } from "sitemap";
import { writeFileSync, mkdirSync } from "fs";
import path from "path";
import process from "node:process";
import { fileURLToPath } from "url";
import Papa from "papaparse";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, "..");
const BASE_URL = "https://growmoreglobalvisa.com";

    const NEWS_SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQujKq38yYT7wmfmeSwYrxrh_JzOrEXza6mOCyIr3WHdOOjiZMljU9iJgbNX-3YvBKnXJ37DWFm6uKf/pub?output=csv";
    const BLOGS_SHEET_URL ="https://docs.google.com/spreadsheets/d/e/2PACX-1vREnKKwMJlMvmmvXmYn7WlVD3yhcU8DH52dwxtnidH0qPXnTbwYi2A0SriGbvR-Bg1cP_Wzx2U8g79r/pub?output=csv";

// Validate Google Sheets URLs
if (!NEWS_SHEET_URL || !BLOGS_SHEET_URL) {
  throw new Error(
    "Missing VITE_NEWS_SHEET_URL or VITE_BLOGS_SHEET_URL in .env"
  );
}

// Normalize Google Sheets column names
const getField = (row, field) => {
  const key = Object.keys(row).find(
    (item) => item.trim().toLowerCase() === field.toLowerCase()
  );

  return key ? String(row[key] ?? "").trim() : "";
};

// Fetch published news and blogs
async function fetchSheet(sheetURL, type) {
  console.log(`Fetching ${type} from Google Sheets...`);

  const response = await fetch(sheetURL);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch ${type}: HTTP ${response.status}`
    );
  }

  const csv = await response.text();

  const result = Papa.parse(csv, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
  });

  if (result.errors.length) {
    console.warn(`${type} CSV warnings:`, result.errors);
  }

  const articles = result.data
    .filter((row) => {
      const slug = getField(row, "slug");
      const title = getField(row, "title");
      const status = getField(row, "status") || "published";

      return (
        slug &&
        title &&
        status.toLowerCase() === "published"
      );
    })
    .map((row) => ({
      id: Number(getField(row, "id")) || 0,
      slug: getField(row, "slug"),
      title: getField(row, "title"),
      date: getField(row, "date"),
    }));

  console.log(`${articles.length} published ${type} found.`);

  return articles;
}

// Static routes from App.jsx
const staticPages = [
  "/",
  "/about-us/",

  // Services
  "/services/work-visa/",
  "/services/migration-visa/",
  "/services/dependent-visa/",
  "/services/visitor-visa/",
  "/services/student-visa/",

  // Latest updates
  "/latest-update/videos/",
  "/latest-update/news/",
  "/latest-update/blogs/",

  // English tests
  "/english-test/",
  "/english-test/ielts/",
  "/english-test/pte/",
  "/english-test/toefl/",
  "/english-test/duolingo/",
  "/english-test/cambridge-c1-advanced/",
  "/english-test/languagecert-academic/",

  // Contact and brochures
  "/contact-us/",
  "/brochures/",

  // Migration assessment
  "/migration-assessment/points-calculator-australia/",
  "/migration-assessment/points-calculator-canada/",

  // Student visas
  "/services/student-visa/australia/",
  "/services/student-visa/dubai/",
  "/services/student-visa/france/",
  "/services/student-visa/germany/",
  "/services/student-visa/singapore/",
  "/services/student-visa/georgia/",
  "/services/student-visa/russia/",
  "/services/student-visa/new-zealand/",
  "/services/student-visa/canada/",
  "/services/student-visa/usa/",
  "/services/student-visa/united-kingdom/",
  "/services/student-visa/europe/",

  // Policies
  "/terms-services/",
  "/privacy-policy/",
  "/cancellation-and-refund-policy/",
  "/artificial-intelligence-use-policy/",
];

// Main sitemap generation
async function generateSitemap() {
  try {
    // Fetch news and blogs simultaneously
    const [news, blogs] = await Promise.all([
      fetchSheet(NEWS_SHEET_URL, "news"),
      fetchSheet(BLOGS_SHEET_URL, "blogs"),
    ]);

    const sitemap = new SitemapStream({
      hostname: BASE_URL,
    });

    // Avoid duplicate URLs
    const urls = new Set();

    function addUrl(url, priority = 0.7, changefreq = "weekly") {
      if (urls.has(url)) return;

      urls.add(url);

      sitemap.write({
        url,
        changefreq,
        priority,
      });
    }

    // Add static pages
    staticPages.forEach((url) => {
      addUrl(url, 0.7, "weekly");
    });

    // Add dynamic news pages
    news.forEach((article) => {
      addUrl(`/news/${article.slug}/`, 0.7, "weekly");
    });

    // Add dynamic blog pages
    blogs.forEach((blog) => {
      addUrl(`/blogs/${blog.slug}/`, 0.7, "weekly");
    });

    sitemap.end();

    const data = await streamToPromise(sitemap);

    // Save sitemap to public folder
    const publicDir = path.join(rootDir, "public");

    mkdirSync(publicDir, {
      recursive: true,
    });

    writeFileSync(
      path.join(publicDir, "sitemap.xml"),
      data.toString(),
      "utf8"
    );

    console.log("--------------------------------");
    console.log("SITEMAP GENERATED SUCCESSFULLY");
    console.log(`Static pages: ${staticPages.length}`);
    console.log(`News pages: ${news.length}`);
    console.log(`Blog pages: ${blogs.length}`);
    console.log(`Total unique URLs: ${urls.size}`);
    console.log("--------------------------------");

  } catch (error) {
    console.error("Sitemap generation failed:", error);
    process.exit(1);
  }
}

generateSitemap();
