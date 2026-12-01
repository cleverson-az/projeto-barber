# Script de Backup - Barbearia Elite
# Executar no PowerShell

param(
    [string]$BackupPath = ".\backup_barbearia_$(Get-Date -Format 'yyyyMMdd_HHmmss').zip"
)

Write-Host "========================================" -ForegroundColor Yellow
Write-Host "  Barbearia Elite - Script de Backup" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Yellow
Write-Host ""

# Verificar se está na pasta correta
if (-not (Test-Path ".\index.html")) {
    Write-Host "ERROR: Este script deve ser executado na pasta do projeto barbearia" -ForegroundColor Red
    exit 1
}

Write-Host "Iniciando backup..." -ForegroundColor Green
Write-Host "Destino: $BackupPath" -ForegroundColor Cyan

# Criar backup
try {
    $filesToInclude = @("index.html", "admin.html", "admin.js", "styles.css", "script.js", "config.json", "thankyou.html", "README.md")

    Compress-Archive -Path $filesToInclude -DestinationPath $BackupPath -Force

    Write-Host "✓ Backup concluído com sucesso!" -ForegroundColor Green
    Write-Host "Arquivo criado: $BackupPath" -ForegroundColor Cyan
}
catch {
    Write-Host "ERRO ao criar backup: $_" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Para restaurar, extraia o arquivo ZIP na pasta do projeto." -ForegroundColor Gray