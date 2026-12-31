import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, 'dist');
const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const SITE_ORIGIN = 'https://luchit-il.cloud.run';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

const ROUTE_SEO = {
  '/': {
    title: 'לוחית — בדיקת רכב לפי מספר רישוי | חינם ממאגרי data.gov.il',
    description:
      'בדיקת רכב בישראל לפי מספר רישוי בחינם ישירות ממאגרי data.gov.il: מפרט טכני, בטיחות ADAS, קילומטראז׳, היסטוריית בעלויות וליסינג, ריקולים פתוחים, אגרת רישוי 2026, פענוח VIN וציון ביטחון לקונה.',
    canonical: `${SITE_ORIGIN}/`,
  },
  '/mileage': {
    title: 'בדיקת קילומטראז׳ לפי מספר רכב בחינם | לוחית',
    description:
      'בדקו בחינם את הקילומטראז׳ האחרון שדווח בטסט ואת הממוצע השנתי מול הממוצע בישראל (~16,000 ק״מ/שנה) — ישירות ממאגר משרד התחבורה.',
    canonical: `${SITE_ORIGIN}/mileage`,
  },
  '/test-check': {
    title: 'בדיקת תוקף טסט ורישיון רכב לפי מספר רישוי | לוחית',
    description:
      'גלו בשניות האם לרכב יש טסט בתוקף, מתי פג התוקף, האם נדרש אישור בלמים או טסט חצי שנתי והאם הרכב פעיל בכביש.',
    canonical: `${SITE_ORIGIN}/test-check`,
  },
  '/license-fee': {
    title: 'מחשבון אגרת רישוי 2026 לפי מספר רכב | לוחית',
    description:
      'חישוב אגרת רישוי שנתית רשמית לשנים 2026–2027 לפי קבוצת מחיר וגיל הרכב, בתוספת אגרת שידור ועלות טסט במכון.',
    canonical: `${SITE_ORIGIN}/license-fee`,
  },
  '/recall': {
    title: 'בדיקת ריקול לרכב לפי מספר רישוי | קריאות שירות פתוחות | לוחית',
    description:
      'בדיקה חיה של קריאות שירות בטיחותיות (ריקול) פתוחות במשרד התחבורה, כולל פירוט התקלה, אופן התיקון ופרטי היבואן.',
    canonical: `${SITE_ORIGIN}/recall`,
  },
  '/ownership': {
    title: 'בדיקת היסטוריית בעלויות, ידיים וליסינג לפי מספר רכב | לוחית',
    description:
      'ציר זמן בעלויות מלא של הרכב: זיהוי עבר של ליסינג, השכרה או חברה וספירת ידיים נכונה בישראל (ללא ספירת העברות לסוחר).',
    canonical: `${SITE_ORIGIN}/ownership`,
  },
};

function formatPlateServer(digits) {
  if (digits.length === 8) return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
  if (digits.length === 7) return `${digits.slice(0, 2)}-${digits.slice(2, 5)}-${digits.slice(5)}`;
  if (digits.length === 6) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  if (digits.length === 5) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return digits;
}

function escapeHtmlAttr(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function applySeoMeta(html, { title, description, canonical, ogUrl }) {
  const safeTitle = escapeHtmlAttr(title);
  const safeDesc = escapeHtmlAttr(description);
  const safeCanonical = escapeHtmlAttr(canonical);
  const safeOgUrl = escapeHtmlAttr(ogUrl);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
      `<link rel="canonical" href="${safeCanonical}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:url" content="${safeOgUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );
}

function sendFile(res, filePath, cacheControl) {
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(content);
  });
}

function sendSpaHtml(res, pathname, searchParams) {
  const indexPath = path.join(distDir, 'index.html');
  fs.readFile(indexPath, 'utf8', (err, html) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const rawPlate = searchParams.get('plate') || '';
    const digits = rawPlate.replace(/\D/g, '');
    let output = html;

    if (/^\d{5,8}$/.test(digits)) {
      const formatted = formatPlateServer(digits);
      output = applySeoMeta(html, {
        title: `דוח רכב ${formatted} | לוחית — בדיקת רכב לפי מספר רישוי`,
        description: `פתחו דוח מלא וחינמי לרכב ${formatted}: ציון ביטחון לקונה, תוקף טסט, קילומטראז׳, ידיים וליסינג, ריקולים פתוחים, מפרט טכני ואגרת רישוי 2026.`,
        canonical: `${SITE_ORIGIN}/`,
        ogUrl: `${SITE_ORIGIN}/?plate=${digits}`,
      });
    } else {
      const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
      const routeMeta = ROUTE_SEO[normalizedPath];
      if (routeMeta) {
        output = applySeoMeta(html, {
          ...routeMeta,
          ogUrl: routeMeta.canonical,
        });
      }
    }

    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(output);
  });
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || '/', 'http://localhost');
  const pathname = decodeURIComponent(reqUrl.pathname);

  if (pathname === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('ok');
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  if (pathname === '/') {
    sendSpaHtml(res, pathname, reqUrl.searchParams);
    return;
  }

  const relativePath = pathname.replace(/^\/+/, '');
  const resolved = path.resolve(distDir, relativePath);

  if (!resolved.startsWith(distDir + path.sep) && resolved !== distDir) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(resolved, (err, stats) => {
    if (!err && stats.isFile()) {
      if (pathname.endsWith('.html')) {
        sendSpaHtml(res, pathname, reqUrl.searchParams);
        return;
      }
      const isHashedAsset = pathname.startsWith('/assets/');
      const cacheControl = isHashedAsset
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=3600';
      sendFile(res, resolved, cacheControl);
      return;
    }

    // SPA fallback only for extension-less routes
    if (path.extname(pathname) === '') {
      sendSpaHtml(res, pathname, reqUrl.searchParams);
      return;
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
  });
});

server.listen(port, host, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
