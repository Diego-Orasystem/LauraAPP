const express = require("express");
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");
const multer = require("multer");
const mammoth = require("mammoth");
const pdfParse = require("pdf-parse");

const app = express();
const PORT = process.env.PORT || 3000;

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const DOCS_FILE = path.join(DATA_DIR, "documents.json");
const CREATIVES_FILE = path.join(DATA_DIR, "creatives.json");
const DOCS_DIR = path.join(ROOT, "uploads", "docs");
const CREATIVE_DIR = path.join(ROOT, "uploads", "creative");

const DOC_EXTENSIONS = new Set(["pdf", "docx", "txt", "md"]);
const IMG_EXTENSIONS = new Set(["png", "jpg", "jpeg", "webp", "gif"]);

function randomId() {
  return crypto.randomUUID();
}

function sanitizeName(name) {
  return name
    .replace(/\.[^.]+$/, "")
    .replace(/[^\w.-]+/g, "-")
    .replace(/-+/g, "-")
    .toLowerCase();
}

function fileExtension(name) {
  return name.toLowerCase().split(".").pop() || "";
}

async function ensureStorage() {
  await fsp.mkdir(DATA_DIR, { recursive: true });
  await fsp.mkdir(DOCS_DIR, { recursive: true });
  await fsp.mkdir(CREATIVE_DIR, { recursive: true });
  if (!fs.existsSync(DOCS_FILE)) {
    await fsp.writeFile(DOCS_FILE, "[]", "utf8");
  }
  if (!fs.existsSync(CREATIVES_FILE)) {
    await fsp.writeFile(CREATIVES_FILE, "[]", "utf8");
  }
}

async function readJson(filePath) {
  await ensureStorage();
  const content = await fsp.readFile(filePath, "utf8");
  try {
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeJson(filePath, data) {
  await fsp.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

function makeIssue(severity, title, detail, suggestion) {
  return {
    id: randomId(),
    severity,
    title,
    detail,
    suggestion,
  };
}

function analyzeApaText(rawText) {
  const text = (rawText || "").replace(/\r/g, "");
  const lines = text.split("\n").map((line) => line.trim());
  const firstLines = lines.slice(0, 25).join(" ");
  const issues = [];
  let score = 100;

  const hasTitleSignal =
    /(universidad|facultad|escuela|trabajo\s+social|tesis|title|t[ií]tulo)/i.test(firstLines) ||
    firstLines.length > 80;
  if (!hasTitleSignal) {
    score -= 18;
    issues.push(
      makeIssue(
        "high",
        "Portada o encabezado poco claro",
        "No se detectaron señales fuertes de portada o titulo al inicio.",
        "Agrega titulo, institucion, autora y fecha en las primeras lineas."
      )
    );
  }

  const citations = text.match(/\([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ'`-]+,\s?\d{4}[a-z]?\)/g) || [];
  if (citations.length === 0) {
    score -= 22;
    issues.push(
      makeIssue(
        "high",
        "No se detectaron citas en texto estilo APA",
        "No encontramos citas tipo (Autor, 2024).",
        "Incluye citas en texto con apellido y año."
      )
    );
  }

  const hasReferencesSection = /(referencias|references)\s*$/im.test(text);
  if (!hasReferencesSection) {
    score -= 20;
    issues.push(
      makeIssue(
        "high",
        "Falta seccion de referencias",
        "No aparece un encabezado claro de Referencias.",
        "Agrega al final la seccion 'Referencias'."
      )
    );
  }

  const referenceLinePattern =
    /^[A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ'`\-\s]+,\s(?:[A-Z]\.\s?)+(?:\(\d{4}\))/;
  const referenceCount = lines.filter((line) => referenceLinePattern.test(line)).length;
  if (referenceCount < 2) {
    score -= 14;
    issues.push(
      makeIssue(
        "medium",
        "Pocas referencias reconocibles",
        "Se detectaron menos de 2 entradas con patron APA claro.",
        "Usa formato: Apellido, A. A. (Año). Titulo. Fuente."
      )
    );
  }

  const longParagraphs = lines.filter((line) => line.split(" ").length > 120).length;
  if (longParagraphs > 1) {
    score -= 8;
    issues.push(
      makeIssue(
        "low",
        "Parrafos extensos",
        "Hay varios parrafos muy largos para lectura academica.",
        "Divide ideas en parrafos mas breves."
      )
    );
  }

  if (/ {3,}/.test(text)) {
    score -= 6;
    issues.push(
      makeIssue(
        "low",
        "Espaciado irregular detectado",
        "Se encontraron multiples espacios consecutivos.",
        "Normaliza el espaciado para mejorar presentacion."
      )
    );
  }

  score = Math.max(0, score);
  let summary = "Se recomienda una revision profunda para cumplir APA con confianza.";
  if (score >= 85) {
    summary = "Muy bien. Base APA solida y ajustes menores.";
  } else if (score >= 65) {
    summary = "Vas bien. Hay puntos APA para pulir antes de entregar.";
  }

  return {
    score,
    summary,
    citationCount: citations.length,
    referenceCount,
    issues,
  };
}

async function extractText(filePath, extension) {
  const fileBuffer = await fsp.readFile(filePath);

  if (extension === "txt" || extension === "md") {
    return fileBuffer.toString("utf8");
  }

  if (extension === "docx") {
    const result = await mammoth.extractRawText({ buffer: fileBuffer });
    return result.value;
  }

  if (extension === "pdf") {
    const result = await pdfParse(fileBuffer);
    return result.text;
  }

  throw new Error("Formato de documento no soportado.");
}

const docStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, DOCS_DIR),
  filename: (req, file, cb) => {
    const ext = fileExtension(file.originalname);
    const base = sanitizeName(file.originalname) || "documento";
    cb(null, `${Date.now()}-${base}.${ext}`);
  },
});

const imgStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, CREATIVE_DIR),
  filename: (req, file, cb) => {
    const ext = fileExtension(file.originalname);
    const base = sanitizeName(file.originalname) || "creative";
    cb(null, `${Date.now()}-${base}.${ext}`);
  },
});

const uploadDoc = multer({
  storage: docStorage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = fileExtension(file.originalname);
    cb(null, DOC_EXTENSIONS.has(ext));
  },
});

const uploadCreative = multer({
  storage: imgStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = fileExtension(file.originalname);
    cb(null, IMG_EXTENSIONS.has(ext));
  },
});

app.use(express.json());
app.use(express.static(path.join(ROOT, "public")));
app.use("/uploads", express.static(path.join(ROOT, "uploads")));

app.get("/api/documents", async (req, res) => {
  const docs = await readJson(DOCS_FILE);
  docs.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  res.json({ documents: docs });
});

app.post("/api/upload-document", (req, res) => {
  uploadDoc.single("file")(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: "Archivo invalido o muy grande (max 20 MB)." });
    }
    if (!req.file) {
      return res.status(400).json({ error: "No se recibio un archivo valido." });
    }

    try {
      const ext = fileExtension(req.file.originalname);
      const text = await extractText(req.file.path, ext);
      const report = analyzeApaText(text);
      const docs = await readJson(DOCS_FILE);

      const record = {
        id: randomId(),
        originalName: req.file.originalname,
        storedName: req.file.filename,
        mimeType: req.file.mimetype || "application/octet-stream",
        size: req.file.size,
        createdAt: new Date().toISOString(),
        report,
      };

      docs.push(record);
      await writeJson(DOCS_FILE, docs);
      return res.status(201).json({ document: record });
    } catch (error) {
      return res
        .status(500)
        .json({ error: "No se pudo analizar el documento. Prueba con otro archivo." });
    }
  });
});

app.get("/api/creatives", async (req, res) => {
  const creatives = await readJson(CREATIVES_FILE);
  creatives.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  res.json({ creatives });
});

app.post("/api/upload-creative", (req, res) => {
  uploadCreative.single("file")(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: "Imagen invalida o muy grande (max 10 MB)." });
    }
    if (!req.file) {
      return res.status(400).json({ error: "No se recibio una imagen valida." });
    }

    const caption = typeof req.body.caption === "string" ? req.body.caption.slice(0, 80) : "";

    const creatives = await readJson(CREATIVES_FILE);
    const record = {
      id: randomId(),
      originalName: req.file.originalname,
      storedName: req.file.filename,
      mimeType: req.file.mimetype || "application/octet-stream",
      size: req.file.size,
      caption,
      createdAt: new Date().toISOString(),
    };

    creatives.push(record);
    await writeJson(CREATIVES_FILE, creatives);
    return res.status(201).json({ creative: record });
  });
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, project: "app", time: new Date().toISOString() });
});

ensureStorage()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`App corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("No se pudo inicializar almacenamiento:", error);
    process.exit(1);
  });
