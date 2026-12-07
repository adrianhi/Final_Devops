# Práctica Final DevOps CI/CD

Aplicación web **Hola Mundo** desarrollada en **Node.js + Express**, con pruebas unitarias en **Jest + Supertest**, contenerizada con **Docker** y automatizada mediante **GitHub Actions** para publicar la imagen en **Docker Hub** y desplegar en producción en **Render**.

Repositorio público: https://github.com/adrianhi/Final_Devops
Aplicación en producción: https://final-devops-hola-mundo.onrender.com/

---

## Endpoints disponibles

| Método | Ruta | Respuesta | Descripción |
| --- | --- | --- | --- |
| `GET` | `/` | `200 OK` (`text/html`) | Página web con el mensaje **"Hola Mundo"** |
| `GET` | `/api/hello` | `200 OK` (`application/json`) | `{ "message": "Hola Mundo", "status": "ok" }` |
| `GET` | `/health` | `200 OK` (`application/json`) | `{ "status": "healthy" }` |

---

## Ejecución local

### Con Node.js

```bash
npm install
npm test
npm start
```

Luego abre `http://localhost:3000`.

### Con Docker

```bash
docker build -t devops-final-hola-mundo .
docker run --rm -p 3000:3000 devops-final-hola-mundo
```

---

## Guía paso a paso: Docker Hub, GitHub Secrets y Render

### Paso 1: Crear cuenta y Access Token en Docker Hub

1. Ingresa a [Docker Hub](https://hub.docker.com/) e inicia sesión (o crea una cuenta gratuita).
2. Haz clic en tu avatar (esquina superior derecha) → **Account Settings** → **Personal access tokens**.
3. Haz clic en **Generate new token**:
   - **Description**: `github-actions-final-devops`
   - **Access permissions**: **Read & Write** (necesario para poder hacer push desde GitHub Actions).
4. Haz clic en **Generate** y copia el token inmediatamente (no volverá a mostrarse).
5. *(Opcional)* En Docker Hub → **Repositories** → **Create repository**, crea un repositorio **Public** llamado `devops-final-hola-mundo`. (Si no lo creas antes, Docker Hub lo creará automáticamente como público en el primer push).

### Paso 2: Configurar los Secrets iniciales en GitHub

1. Ve a tu repositorio: https://github.com/adrianhi/Final_Devops/settings/secrets/actions
2. Crea estos dos **Repository secrets** con el botón **New repository secret**:
   - `DOCKERHUB_USERNAME`: tu nombre de usuario de Docker Hub (en minúsculas).
   - `DOCKERHUB_TOKEN`: el token **Read & Write** que generaste en el Paso 1.

### Paso 3: Hacer el primer push a GitHub

Desde la carpeta del proyecto ejecuta:

```bash
git push -u origin main
```

Ve a la pestaña **Actions** en GitHub:
- Los jobs **`test`** y **`build-and-push`** pasarán en verde y subirán la imagen `docker.io/<TU_USUARIO>/devops-final-hola-mundo:latest` a Docker Hub.
- El job **`deploy`** fallará **solo en esta primera ejecución** porque aún falta crear el servicio en Render y registrar el secret `RENDER_DEPLOY_HOOK_URL`.

### Paso 4: Crear el Web Service en Render

1. Inicia sesión en [Render Dashboard](https://dashboard.render.com/) (puedes entrar con tu cuenta de GitHub).
2. Haz clic en **New +** → **Web Service**.
3. En la sección **Deploy an existing image from a registry**, selecciona **Existing Image**.
4. En **Image URL**, escribe:
   ```text
   docker.io/<TU_USUARIO>/devops-final-hola-mundo:latest
   ```
   *(Reemplaza `<TU_USUARIO>` por tu usuario real de Docker Hub).*
5. Completa la configuración:
   - **Name**: `final-devops-hola-mundo` (o el nombre que prefieras)
   - **Region**: la más cercana (por ejemplo `Oregon` o `Ohio`)
   - **Instance Type**: **Free**
6. Haz clic en **Deploy Web Service**.
7. Espera a que el estado cambie a **Live** y abre la URL pública generada por Render (por ejemplo `https://final-devops-hola-mundo.onrender.com`) para comprobar que responde **"Hola Mundo"**.
8. En el menú lateral del servicio en Render, entra a **Settings**, busca la sección **Deploy Hook** y copia la URL del webhook.

### Paso 5: Agregar el Deploy Hook en GitHub y validar todo el pipeline

1. Vuelve a https://github.com/adrianhi/Final_Devops/settings/secrets/actions
2. Haz clic en **New repository secret** y agrega:
   - **Name**: `RENDER_DEPLOY_HOOK_URL`
   - **Secret**: la URL del Deploy Hook que copiaste en Render.
3. Ve a la pestaña **Actions** → **CI/CD Pipeline** → **Run workflow** → **Run workflow** (o haz cualquier cambio pequeño, commit y `git push`).
4. Verifica que los 3 jobs terminen en verde:
   - `test`
   - `build-and-push`
   - `deploy`

---

## Entregables de la práctica

1. **Enlace del repositorio público**: `https://github.com/adrianhi/Final_Devops`
2. **URL de la aplicación en producción**: `https://final-devops-hola-mundo.onrender.com/`
