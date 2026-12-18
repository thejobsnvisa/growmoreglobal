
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

// Your existing static pages
const staticPages = [
  "/",
  "/who-we-are/",
  "/migrate-to-australia/",

  // Services
  "/our-services/individual/",
  "/our-services/employers/",
  "/our-services/student-visa/",
  "/our-services/gsm-general-skilled-migration/",
  "/our-services/dama/",
  "/our-services/labour-agreement/",

  // Tools
  "/points-calculator/",

  // Media
  "/videos/",
  "/news/",
  "/blogs/",

  // Contact
  "/contact-us/",
  "/book-consultation/",
  "/brochures/",

  // Policies
  "/privacy-policy/",
  "/terms-services/",
  "/cancellation-and-refund-policy/",
  "/artificial-intelligence-use-policy/",

  // Checklists
  "/checklist-for-dama/",
  "/checklist-for-gsm-general-skilled-migration/",
  "/checklist-for-labour-agreement/",

  // Student
  "/our-services/student-visa/student-visa-australia/",
  "/our-services/student-visa/student-visa-dubai/",
  "/our-services/student-visa/student-visa-uk/",

  // Employer
  "/our-services/employers/standard-business-sponsorship/",
  "/our-services/employers/labour-agreement/",
  "/our-services/employers/nomination-application/",
  "/our-services/employers/regional-certifying-body-approval/",
  "/our-services/employers/business-case-preparation/",
  "/our-services/employers/training-plan/",
  "/our-services/employers/labour-market-testing-lmt-for-sc494-and-sc482-visas/",

  // Individual
  "/our-services/individual/employer-sponsored-visa/",
  "/our-services/individual/general-skilled-visa/",
  "/our-services/individual/family-visa/",
  "/our-services/individual/temporary-work-short-stay-visa/",
  "/our-services/individual/global-talent-visa/",
  "/our-services/individual/working-holiday-work-holiday-visa/",
  "/our-services/individual/business-investor-visa/",
  "/our-services/individual/refugee-visa/",
  "/our-services/individual/visitor-evisitor-eta-visa/",
  "/our-services/individual/student-guardian-visa/",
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
