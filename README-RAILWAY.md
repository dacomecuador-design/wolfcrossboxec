# WolfcrossBox - Deploy en Railway

## PASO 1: Crear repositorio en GitHub

1. Anda a https://github.com/new
2. Nombre del repo: `wolfcrossbox`
3. Dejalo en Publico
4. NO marques "Add a README"
5. Click en "Create repository"

## PASO 2: Subir el codigo

En tu terminal (en la carpeta del proyecto), ejecuta estos comandos uno por uno:

```bash
git init
git add .
git commit -m "WolfcrossBox fullstack"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/wolfcrossbox.git
git push -u origin main
```

Reemplaza `TU-USUARIO` con tu nombre de usuario de GitHub.

## PASO 3: Conectar con Railway

1. En Railway (donde estas ahora), selecciona **"GitHub Repository"**
2. Conecta tu cuenta de GitHub
3. Busca y selecciona el repo `wolfcrossbox`
4. Railway va a detectar automaticamente que es Node.js

## PASO 4: Configurar Variables de Entorno

En Railway, anda a la pestaña **"Variables"** de tu proyecto y agrega estas variables (copia los valores del archivo `.env` de tu proyecto):

| Variable | Valor |
|----------|-------|
| `DATABASE_URL` | `mysql://447SXmn169nx93C.root:...` (copiar del .env) |
| `VITE_APP_ID` | `19e50f56-70f2-8e2f-8000-00008258b159` |
| `VITE_KIMI_AUTH_URL` | `https://auth.kimi.com` |
| `APP_SECRET` | `...` (copiar del .env) |
| `KIMI_AUTH_URL` | `https://auth.kimi.com` |
| `OWNER_UNION_ID` | `d7llu0mn3mk3r6thnlqg` |
| `NODE_ENV` | `production` |

## PASO 5: Deploy

1. Railway va a hacer deploy automaticamente
2. Cuando termine, te va a dar una URL tipo `https://wolfcrossbox.up.railway.app`
3. Esa es tu URL de produccion

## IMPORTANTE: Base de datos

La base de datos MySQL ya esta configurada en TiDB Cloud. El backend se conecta directamente ahi. No necesitas crear una base de datos en Railway.
