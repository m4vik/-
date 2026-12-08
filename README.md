# PoE2 1.0.0 — Анализатор патчноута Conquerors of Wraeclast

Интерактивный веб-анализатор обновления **Content Update 1.0.0 — Path of Exile 2: Full Release** с разбивкой баффов, нерфов и реворков по билдам, камням умений, восхождениям и уникальным предметам, а также с ховер-карточками и прямыми ссылками на **PoE2DB** (`poe2db.tw/ru` и `poe2db.tw/us`).

## Публикация на GitHub Pages

1. Создайте репозиторий на GitHub и отправьте код в ветку `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial PoE2 1.0.0 Patch Analyzer"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
2. В настройках репозитория откройте **Settings → Pages → Source** и выберите **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` автоматически соберёт `dist/` и опубликует сайт.

## Локальный запуск

```bash
npm install
npm run dev
```
