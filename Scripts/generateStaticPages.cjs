
const fs = require("fs");
const path = require("path");

(async () => {
  try {
    const { default: Papa } = await import("papaparse");

    // ==========================================
    // CONFIGURATION
    // ==========================================

    const NEWS_SHEET_URL =
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vQujKq38yYT7wmfmeSwYrxrh_JzOrEXza6mOCyIr3WHdOOjiZMljU9iJgbNX-3YvBKnXJ37DWFm6uKf/pub?output=csv";

    const BLOGS_SHEET_URL =
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vREnKKwMJlMvmmvXmYn7WlVD3yhcU8DH52dwxtnidH0qPXnTbwYi2A0SriGbvR-Bg1cP_Wzx2U8g79r/pub?output=csv";

    const BASE_URL = "https://growmoreglobalvisa.com";
    const SITE_NAME = "Growmore Global Visa";

    const distDir = path.join(process.cwd(), "dist");
    const templatePath = path.join(distDir, "index.html");

    // ==========================================
    // CHECK BUILD FILES
    // ==========================================

    if (!fs.existsSync(templatePath)) {
      throw new Error(
        "dist/index.html not found. Run npm run build first."
      );
    }

    if (!NEWS_SHEET_URL || !BLOGS_SHEET_URL) {
      throw new Error("Google Sheets URLs are missing.");
    }

    const template = fs.readFileSync(templatePath, "utf8");

    // ==========================================
    // HTML HELPERS
    // ==========================================

    const escapeHTML = (value = "") =>
      String(value)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    const escapeJSON = (value) =>
      JSON.stringify(value).replace(/</g, "\\u003c");

    // Normalize image URLs.
    const getImageUrl = (image) => {
      if (!image) return "";

      const value = String(image).trim();

      if (/^https?:\/\//i.test(value)) {
        return value;
      }

      return `${BASE_URL}/${value.replace(/^\/+/, "")}`;
    };

    // Get Google Sheet field regardless of header capitalization.
    const getField = (row, field) => {
      const key = Object.keys(row).find(
        (item) =>
          item.trim().toLowerCase() === field.toLowerCase()
      );

      return key ? String(row[key] ?? "").trim() : "";
    };

    // ==========================================
    // FETCH GOOGLE SHEETS CSV
    // ==========================================

    async function fetchSheet(sheetURL, type) {
      console.log(`Fetching ${type} data from Google Sheets...`);

      const response = await fetch(sheetURL, {
        headers: {
          "User-Agent": "Growmore-Static-Page-Generator",
        },
        signal: AbortSignal.timeout(30000),
      });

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

      if (result.errors.length > 0) {
        console.warn(
          `${type} CSV parsing warnings:`,
          result.errors
        );
      }

      const formatted = result.data
        .filter((row) => {
          const slug = getField(row, "slug");
          const title = getField(row, "title");
          const status = (
            getField(row, "status") || "published"
          ).toLowerCase();

          return (
            slug &&
            title &&
            status === "published"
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

      console.log(
        `${formatted.length} published ${type} found.`
      );

      return formatted;
    }

    // ==========================================
    // REMOVE OLD SEO METADATA
    // ==========================================

    function removeExistingMeta(html) {
      return html
        .replace(/<title>[\s\S]*?<\/title>/gi, "")
        .replace(
          /<meta\s+name=["']description["'][^>]*>/gi,
          ""
        )
        .replace(
          /<link\s+rel=["']canonical["'][^>]*>/gi,
          ""
        )
        .replace(
          /<meta\s+property=["']og:[^>]*>/gi,
          ""
        )
        .replace(
          /<meta\s+name=["']twitter:[^>]*>/gi,
          ""
        )
        .replace(
          /<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi,
          ""
        );
    }

    // ==========================================
    // NORMALIZE ARTICLE CONTENT
    // ==========================================

    function normalizeContent(content) {
      if (!content) return "";

      // Content from Google Sheets is expected to contain
      // trusted HTML markup, including article headings and paragraphs.
      // Do not escape it, otherwise the HTML will display as plain text.
      return String(content).trim();
    }

    // ==========================================
    // GENERATE STATIC ARTICLE PAGE
    // ==========================================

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

      // Validate route and slug.
      if (
        !slug ||
        slug === "." ||
        slug === ".." ||
        /[\\?#]/.test(slug)
      ) {
        throw new Error(`Invalid route: ${route}`);
      }

      const cleanRoute =
        `/${route.split("/").filter(Boolean).join("/")}`;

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

      const articleContent = normalizeContent(content);

      if (!articleContent) {
        console.warn(
          `Warning: ${type} "${slug}" has empty content.`
        );
      }

      // ==========================================
      // STRUCTURED DATA
      // ==========================================

      const schemaType =
        type === "news" ? "NewsArticle" : "BlogPosting";

      const structuredData = {
        "@context": "https://schema.org",
        "@type": schemaType,
        headline: title,
        description: description,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalURL,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: `${BASE_URL}/`,
        },
      };

      if (imageUrl) {
        structuredData.image = [imageUrl];
      }

      if (date) {
        const parsedDate = new Date(date);

        if (!Number.isNaN(parsedDate.getTime())) {
          structuredData.datePublished =
            parsedDate.toISOString();
        }
      }

      // ==========================================
      // SEO METADATA
      // ==========================================

      const metadata = `
<title>${safeTitle}</title>

<meta name="description" content="${safeDescription}" />

<link rel="canonical" href="${safeCanonical}" />

<meta property="og:type" content="article" />
<meta property="og:title" content="${safeTitle}" />
<meta property="og:description" content="${safeDescription}" />
<meta property="og:url" content="${safeCanonical}" />
<meta property="og:site_name" content="${SITE_NAME}" />

${
  imageUrl
    ? `
<meta property="og:image" content="${safeImage}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
`
    : ""
}

<meta name="twitter:card" content="${
        imageUrl ? "summary_large_image" : "summary"
      }" />

<meta name="twitter:title" content="${safeTitle}" />
<meta name="twitter:description" content="${safeDescription}" />

${
  imageUrl
    ? `<meta name="twitter:image" content="${safeImage}" />`
    : ""
}

<meta name="robots" content="index, follow" />

<script type="application/ld+json">
${escapeJSON(structuredData)}
</script>
`;

      // ==========================================
      // STATIC ARTICLE HTML
      // ==========================================

      const staticArticle = `
<main id="static-page-content" class="static-page-content">
  <article>
    <header>
      ${
        safeCategory
          ? `<p>${safeCategory}</p>`
          : ""
      }

      <h1>${safeTitle}</h1>

      ${
        safeDate
          ? `<time datetime="${escapeHTML(
              !Number.isNaN(new Date(date).getTime())
                ? new Date(date).toISOString()
                : date
            )}">${safeDate}</time>`
          : ""
      }

      ${
        imageUrl
          ? `
          <img
            src="${safeImage}"
            alt="${safeTitle}"
            width="1200"
            height="630"
            fetchpriority="high"
            decoding="async"
          />
          `
          : ""
      }
    </header>

    <section class="article-content">
      ${articleContent}
    </section>
  </article>
</main>
`;

      // ==========================================
      // INSERT SEO INTO INITIAL HTML
      // ==========================================

      let html = removeExistingMeta(template);

      if (!html.includes("</head>")) {
        throw new Error(
          `Missing </head> in HTML template for ${cleanRoute}`
        );
      }

      if (!html.includes("</body>")) {
        throw new Error(
          `Missing </body> in HTML template for ${cleanRoute}`
        );
      }

      html = html.replace(
        "</head>",
        `${metadata}\n</head>`
      );

      html = html.replace(
        "</body>",
        `${staticArticle}\n</body>`
      );

      // ==========================================
      // WRITE HTML FILE
      // ==========================================

      const outputPath = path.join(pageDir, "index.html");

      fs.writeFileSync(
        outputPath,
        html,
        "utf8"
      );

      console.log(`Generated ${type}: ${cleanRoute}`);
    }

    // ==========================================
    // FETCH BLOGS AND NEWS
    // ==========================================

    const [news, blogs] = await Promise.all([
      fetchSheet(NEWS_SHEET_URL, "news"),
      fetchSheet(BLOGS_SHEET_URL, "blogs"),
    ]);

    // ==========================================
    // GENERATE BLOG PAGES
    // ==========================================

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

    // ==========================================
    // GENERATE NEWS PAGES
    // ==========================================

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

    // ==========================================
    // COMPLETION SUMMARY
    // ==========================================

    console.log("--------------------------------");
    console.log("STATIC PAGE GENERATION COMPLETE");
    console.log(`Blogs generated: ${blogs.length}`);
    console.log(`News generated: ${news.length}`);
    console.log("--------------------------------");

  } catch (error) {
    console.error(
      "Static page generation failed:",
      error
    );

    process.exit(1);
  }
})();
