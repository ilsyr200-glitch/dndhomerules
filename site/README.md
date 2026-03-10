# Site README

How to run locally:

1. Install Node.js 16+ (recommended 18 LTS).
2. From this folder run:

```powershell
npm install
npm run start
```

This will start the Docusaurus dev server at http://localhost:3000

Importing your DOCX:
- The original `Все домашние правила.docx` is in the project root.
- Run `..\convert-docx.ps1` from the project root to convert to Markdown (requires `pandoc`).
