# LauraPaper (HTML puro)

App funcional para subir trabajos academicos, revisar normas APA basicas y guardar imagenes creativas.

## Ejecutar

```powershell
cd c:\Users\Diego\OneDrive\Escritorio\integracionExcelBackend\MineriaDatos\ProyectoAmorAPA\apa-con-amor-html
npm install
npm run dev
```

Abrir en:

`http://localhost:3000`

## Lo que incluye

- Frontend en HTML/CSS/JS sin framework.
- API en Node + Express.
- Subida de documentos `PDF`, `DOCX`, `TXT`, `MD`.
- Analisis APA inicial (citas, referencias, estructura basica).
- Subida de imagenes para galeria creativa.
- Persistencia local con JSON:
  - `data/documents.json`
  - `data/creatives.json`

## Nota

Es un verificador de apoyo (no reemplaza revision academica final manual de normas APA 7).
