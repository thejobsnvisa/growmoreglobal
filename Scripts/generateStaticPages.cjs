
const fs = require("fs");
const path = require("path");

(async () => {
  try {
    // Load Vite environment variables
    const { loadEnv } = await import("vite");
    const { default: Papa } = await import("papaparse");

    const env = loadEnv("production", process.cwd(), "VITE_");
    const NEWS_SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQujKq38yYT7wmfmeSwYrxrh_JzOrEXza6mOCyIr3WHdOOjiZMljU9iJgbNX-3YvBKnXJ37DWFm6uKf/pub?output=csv";
    const BLOGS_SHEET_URL ="https://docs.google.com/spreadsheets/d/e/2PACX-1vREnKKwMJlMvmmvXmYn7WlVD3yhcU8DH52dwxtnidH0qPXnTbwYi2A0SriGbvR-Bg1cP_Wzx2U8g79r/pub?output=csv";
  
const BASE_URL = "https://growmoreglobalvisa.com";
    const distDir = path.join(process.cwd(), "dist");

    if (!fs.existsSync(path.join(distDir, "index.html"))) {
      throw new Error("dist/index.html not found. Run Vite build first.");
    }

    if (!NEWS_SHEET_URL || !BLOGS_SHEET_URL) {
      throw new Error(
        "Missing VITE_NEWS_SHEET_URL or VITE_BLOGS_SHEET_URL in .env"
      );
    }

    // Read base Vite HTML
    const template = fs.readFileSync(
      path.join(distDir, "index.html"),
      "utf8"
    );

    // Escape HTML metadata
    const escapeHTML = (value = "") =>
      String(value)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Normalize image URLs
    const getImageUrl = (image) => {
      if (!image) return "";

      if (/^https?:\/\//i.test(image)) {
        return image;
      }

      return `${BASE_URL}/${image.replace(/^\/+/, "")}`;
    };

    // Get Google Sheet field regardless of header capitalization
    const getField = (row, field) => {
      const key = Object.keys(row).find(
        (item) => item.trim().toLowerCase() === field.toLowerCase()
      );

      return key ? String(row[key] ?? "").trim() : "";
    };

    // Fetch and parse Google Sheets CSV
    async function fetchSheet(sheetURL, type) {
      console.log(`Fetching ${type} data from Google Sheets...`);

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
        console.warn(`${type} CSV parsing warnings:`, result.errors);
      }

      const formatted = result.data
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
        .map((row) => {
          const title = getField(row, "title");

          return {
            id: Number(getField(row, "id")) || 0,
            slug: getField(row, "slug"),
            title,

            metaTitle:
              getField(row, "metaTitle") || title,

            metaDescription:
              getField(row, "metaDescription") || title,

            image: getField(row, "image"),

            content: getField(row, "content"),

            date: getField(row, "date"),

            category: getField(row, "category"),
          };
        })
        .sort((a, b) => b.id - a.id);

      console.log(`${formatted.length} published ${type} found.`);

      return formatted;
    }

    // Remove existing duplicate metadata
    function removeExistingMeta(html) {
      return html
        .replace(/<title>[\s\S]*?<\/title>/gi, "")
        .replace(/<meta\s+name=["']description["'][^>]*>/gi, "")
        .replace(/<link\s+rel=["']canonical["'][^>]*>/gi, "")
        .replace(/<meta\s+property=["']og:[^>]*>/gi, "")
        .replace(/<meta\s+name=["']twitter:[^>]*>/gi, "");
    }

    // Generate individual static article pages with SEO metadata and article source
    function createPage({
      route,
      title,
      description,
      image,
      content = "",
      date = "",
      category = "",
      type,
    }) {
      const slug = route.split("/").filter(Boolean).pop();

      // Prevent unsafe directory names
      if (!slug || slug === "." || slug === ".." || slug.includes("\\")) {
        throw new Error(`Invalid route: ${route}`);
      }

      const cleanRoute = `/${route.split("/").filter(Boolean).join("/")}`;

      const pageDir = path.join(
        distDir,
        ...cleanRoute.split("/").filter(Boolean)
      );

      fs.mkdirSync(pageDir, {
        recursive: true,
      });

      const canonicalURL = `${BASE_URL}${cleanRoute}/`;
      const imageUrl = getImageUrl(image);

      const safeTitle = escapeHTML(title);
      const safeDescription = escapeHTML(description);
      const safeImage = escapeHTML(imageUrl);
      const safeCanonical = escapeHTML(canonicalURL);
      const safeDate = escapeHTML(date);
      const safeCategory = escapeHTML(category);

      let html = removeExistingMeta(template);

      const metadata = `
<title>${safeTitle}</title>

<meta name="description" content="${safeDescription}" />

<link rel="canonical" href="${safeCanonical}" />

<meta property="og:type" content="article" />
<meta property="og:title" content="${safeTitle}" />
<meta property="og:description" content="${safeDescription}" />
${imageUrl ? `<meta property="og:image" content="${safeImage}" />` : ""}
${imageUrl ? `<meta property="og:image:width" content="1200" />` : ""}
${imageUrl ? `<meta property="og:image:height" content="630" />` : ""}
<meta property="og:url" content="${safeCanonical}" />
<meta property="og:site_name" content="Growmore Immigration" />

<meta name="twitter:card" content="${imageUrl ? "summary_large_image" : "summary"}" />
<meta name="twitter:title" content="${safeTitle}" />
<meta name="twitter:description" content="${safeDescription}" />
${imageUrl ? `<meta name="twitter:image" content="${safeImage}" />` : ""}

`;

      const staticArticle = `
<main id="static-page-content" class="static-page-content">
  <article>
    <header>
      ${safeCategory ? `<p>${safeCategory}</p>` : ""}
      <h1>${safeTitle}</h1>
      ${safeDate ? `<time>${safeDate}</time>` : ""}
      ${imageUrl ? `<img src="${safeImage}" alt="${safeTitle}" />` : ""}
    </header>
    <section>${String(content || "").trim()}</section>
  </article>
</main>
`;

      html = html.replace(
        "</head>",
        `${metadata}</head>`
      );

      html = html.replace(
        "</body>",
        `${staticArticle}</body>`
      );

      fs.writeFileSync(
        path.join(pageDir, "index.html"),
        html,
        "utf8"
      );

      console.log(`Generated ${type}: ${cleanRoute}`);
    }

    // Fetch both data sources
    const [news, blogs] = await Promise.all([
      fetchSheet(NEWS_SHEET_URL, "news"),
      fetchSheet(BLOGS_SHEET_URL, "blogs"),
    ]);

    // Generate individual blog pages
    blogs.forEach((blog) => {
      createPage({
        route: `/blogs/${blog.slug}`,
        title: blog.metaTitle,
        description: blog.metaDescription,
        image: blog.image,
        content: blog.content,
        date: blog.date,
        category: blog.category,
        type: "blog",
      });
    });

    // Generate individual news pages
    news.forEach((item) => {
      createPage({
        route: `/news/${item.slug}`,
        title: item.metaTitle,
        description: item.metaDescription,
        image: item.image,
        content: item.content,
        date: item.date,
        category: item.category,
        type: "news",
      });
    });

    console.log("--------------------------------");
    console.log("STATIC PAGE GENERATION COMPLETE");
    console.log(`Blogs generated: ${blogs.length}`);
    console.log(`News generated: ${news.length}`);
    console.log("--------------------------------");

  } catch (error) {
    console.error("Static page generation failed:", error);
    process.exit(1);
  }
})();
