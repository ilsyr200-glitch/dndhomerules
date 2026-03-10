<#
PowerShell script: конвертирует "Все домашние правила.docx" в Markdown и складывает в docs/.

Требования:
- pandoc (https://pandoc.org/) должен быть установлен и доступен в PATH.

Использование (в PowerShell):
    .\convert-docx.ps1

#>

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$src = Join-Path $root "Все домашние правила.docx"
$outDir = Join-Path $root "docs"

if (-not (Test-Path $src)) {
    Write-Error "Исходный файл не найден: $src"
    exit 1
}

if (-not (Get-Command pandoc -ErrorAction SilentlyContinue)) {
    Write-Error "pandoc не найден в PATH. Установите pandoc: https://pandoc.org/"
    exit 2
}

if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }

$outFile = Join-Path $outDir "all-rules.md"

Write-Host "Конвертация $src -> $outFile"
pandoc -f docx -t gfm -o $outFile $src

if ($LASTEXITCODE -ne 0) {
    Write-Error "pandoc вернул ошибку. Код: $LASTEXITCODE"
    exit $LASTEXITCODE
}

Write-Host "Готово. Откройте $outFile и проверьте структуру."
