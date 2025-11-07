# Demo: API local + GitHub Pages

Proyecto estático de ejemplo que muestra posts desde `api/data.json` y permite crear posts simulados guardados en `localStorage`.

Cómo probar localmente

1. Abre PowerShell en la carpeta del proyecto (donde está `index.html`).

2. Levanta un servidor HTTP simple (recomendado para que `fetch` funcione):

```powershell
python -m http.server 8000
```

3. Abre en el navegador:

http://localhost:8000

Notas
- `api/data.json` contiene posts de ejemplo.
- Los posts creados se guardan en `localStorage` y se muestran junto a los posts del JSON.
- Se corrigieron rutas y pequeños problemas de accesibilidad (labels, aria-live).
