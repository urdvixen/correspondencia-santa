# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña en español donde cualquier persona puede escribir y enviar una carta a Santa Claus, recibir una respuesta generada con inteligencia artificial (Gemini en Vertex AI) en formato de postal realista del Polo Norte y consultar las cartas recientes persistidas en Cloud Firestore.

El proyecto está empaquetado para producción con Next.js `standalone` y desplegado en **Google Cloud Run**.

---

## 2. Stack técnico

| Capa | Tecnología | Detalle |
| :--- | :--- | :--- |
| Framework web | **Next.js 16** (`^16.5.1`) | App Router, Route Handlers, `output: "standalone"` y `serverExternalPackages` |
| Librería UI | **React 19** (`^19.3.1`) | Componentes cliente interactivos y Server Components |
| Lenguaje | **TypeScript** (`^6.0.3`) | Configuración con `"strict": true` |
| Estilos | **Tailwind CSS v4** (`^4.3.5`) | Integrado mediante `@tailwindcss/postcss` |
| Tipografía | **`next/font/google`** | `Lora` (títulos), `Plus Jakarta Sans` (formularios y lectura) y `Caveat` (manuscrita para la postal y firma) |
| IA Generativa | **`@google/genai`** (`^3.9.0`) | Vertex AI (`vertexai: true`, proyecto `<TU-PROJECT-ID>`, ubicación `global`, modelo `gemini-3.8-flash`) |
| Base de datos | **`@google-cloud/firestore`** (`^9.4.1`) | Cloud Firestore (modo Native, colección `cartas`), autenticado con ADC en servidor |
| Calidad de código | **ESLint 9** (`^9.39.5`) | Configuración `eslint-config-next/core-web-vitals` y `eslint-config-next/typescript` |
| Contenedor / Runtime | **Node.js 22 Alpine** | `Dockerfile` multi-etapa escuchando en `0.0.0.0:8080` |

---

## 3. Funcionalidades

La interfaz principal (`src/app/page.tsx`) se organiza en un bloque superior unificado (contador navideño + cartel «Se Busca») y un diseño responsivo de **dos paneles** (una columna en móvil, dos columnas `lg:grid-cols-12` en escritorio) con estética navideña cálida y alto contraste.

### Bloque superior unificado: Contador y Cartel «Se Busca» (`src/components/ContadorSanta.tsx` y `src/components/CartelSeBuscaSanta.tsx`)
- **Contador para la llegada de Santa (`lg:col-span-7`)**:
  - Cuenta regresiva en tiempo real (días, horas, minutos y segundos) hasta el **25 de diciembre a las 00:00** en la hora local del usuario (si ya pasó Navidad, apunta al 25 de diciembre del año siguiente; el 25 de diciembre muestra el mensaje `"¡Santa ya llegó! ¡Feliz Navidad!"`).
  - Presentado en 4 bloques estilo ladrillo LEGO (rojo, verde, amarillo y azul) con *studs* superiores y tipografía numérica `tabular-nums`. El cálculo inicia tras el montaje en navegador para evitar inconsistencias SSR/CSR y mantener la estabilidad visual (CLS = 0).
- **Cartel «Se Busca» estilo One Piece (`lg:col-span-5`)**:
  - Cartel compacto en formato pergamino (`.cartel-pergamino`) con tachuelas en las esquinas, encabezado **WANTED / SE BUSCA / VIVO O CON REGALOS**, retrato SVG ilustrado de Santa Claus bajo la noche estrellada del Polo Norte, apodo *«El Rey de los Regalos»*, recompensa en Berries **`24,120,000,000 -`** (*Pagadero en galletas y leche tibia*) y sello **MARINA DEL POLO NORTE**.

### Formulario (`src/components/FormularioCarta.tsx`)
- **Tres campos obligatorios**:
  - **Tu nombre** (`maxLength={80}`).
  - **Tu ciudad** (`maxLength={80}`).
  - **Tu carta para Santa** (`maxLength={500}`) con contador de caracteres en tiempo real (`X / 500`).
- **Chips de sugerencias rápidas**: 5 botones táctiles con ideas navideñas preescritas (*Paz y familia*, *Saludo a los elfos*, *Para Rodolfo*, *Un deseo especial*, *Año nuevo con luz*) que rellenan el campo de la carta con un clic.
- **Validación y envío**: valida campos vacíos y longitud máxima tanto en el cliente como en `POST /api/carta`. El botón **"Enviar carta al Polo Norte"** se deshabilita mientras la solicitud está en curso.

### Postal (`src/components/BuzonPostal.tsx` y `src/components/PostalSanta.tsx`)
- **Pestaña "Postal de Santa"**:
  - Al enviar una carta a `POST /api/carta`, muestra el estado de carga **"Los elfos están entregando tu carta..."** con animación ligera (`transform` / `opacity`).
  - La respuesta es generada en vivo por **Gemini** (`gemini-3.8-flash` vía Vertex AI) siguiendo un `systemInstruction` en español que personaliza el mensaje según el nombre, ciudad y contenido de la carta.
  - Despliega la respuesta en formato de postal real del **Correo Aéreo del Polo Norte**:
    - Borde perimetral perforado tipo sello postal en los 4 lados, estampilla navideña y matasellos oficial del Polo Norte.
    - Cuerpo del mensaje en **tipografía manuscrita** (`Caveat`) con alto contraste y tamaño legible tanto en escritorio como en celular.
    - Firma manuscrita dedicada **"Santa Claus, Polo Norte"** al cierre de la postal.
    - El recuadro `"Tu carta enviada"` se muestra únicamente cuando el campo `carta` está presente (es decir, en la postal recién enviada).

### Cartas recientes y sistema de rarezas (`src/components/BuzonPostal.tsx` y `src/app/api/cartas/route.ts`)
- **Pestaña "Cartas recientes"**:
  - Consulta **`GET /api/cartas`** (`force-dynamic`) al cargar la página y actualiza el listado tras cada envío exitoso.
  - Devuelve las **20 cartas más recientes** ordenadas por `createdAt` descendente desde Cloud Firestore, proyectando únicamente `id`, `nombre`, `ciudad`, `respuesta`, `rareza` y `createdAt` (sin exponer el texto privado `carta`).
  - Muestra cada tarjeta con nombre, ciudad, fecha/hora, insignia de **rareza** y un extracto de la respuesta de Santa, además del botón **"Ver postal de Santa"** para abrir su postal en la pestaña principal.
- **Rareza aleatoria**: cada nuevo registro asigna aleatoriamente una de las 5 rarezas (`Comun`, `Rara`, `Súper`, `Ultra`, `Secreta`) mediante `asignarRarezaAleatoria()`, con insignia visual diferenciada por color y alto contraste.

### Toque visual de temática LEGO
- **Acentos de bloques en toda la interfaz**: cenefa superior decorativa con *studs* (`.lego-strip`), ícono SVG de ladrillo navideño en el encabezado, tarjetas con relieve inferior (`border-b-4`), *studs* decorativos en los encabezados y botones/chips con respuesta táctil (`active:translate-y-0.5`).

### Animación sutil de nieve en el fondo (`src/components/NieveFondo.tsx`)
- **Capa decorativa detrás del contenido**: capa fija (`z-0`, `pointer-events-none`, `aria-hidden="true"`) detrás del contenido principal (`z-10`) para preservar la legibilidad y el contraste sin interferir con los clics.
- **CSS puro compuesto en GPU**: sin JavaScript en el hilo principal (`requestAnimationFrame` o `<canvas>`), animando únicamente `transform: translate3d(...)` y `opacity`.
- **Optimizada para celular**: 18 copos suaves en pantallas medianas/grandes y 10 en móviles (`hidden sm:block`), con `contain: strict` y desactivación automática bajo `prefers-reduced-motion: reduce`.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── public/
│   └── favicon.svg                  # Ícono SVG navideño de la aplicación
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── carta/
│   │   │   │   └── route.ts         # Endpoint POST /api/carta (Gemini + guardado en Firestore)
│   │   │   └── cartas/
│   │   │       └── route.ts         # Endpoint GET /api/cartas (force-dynamic, top 20 recientes)
│   │   ├── globals.css              # Tailwind v4, fuentes, borde postal, sello, nieve, LEGO y pergamino
│   │   ├── layout.tsx               # Layout raíz, metadatos en español, fuentes Google y NieveFondo
│   │   └── page.tsx                 # Interfaz principal (contador + cartel + dos paneles)
│   ├── components/
│   │   ├── BuzonPostal.tsx          # Panel derecho: pestañas "Postal de Santa" y "Cartas recientes" con rareza
│   │   ├── CartelSeBuscaSanta.tsx   # Cartel "Se Busca" estilo One Piece para Santa Claus
│   │   ├── ContadorSanta.tsx        # Cuenta regresiva navideña en bloques estilo LEGO
│   │   ├── FormularioCarta.tsx      # Panel izquierdo: formulario, contador y chips de sugerencias
│   │   ├── NieveFondo.tsx           # Animación sutil de nieve en el fondo (CSS puro)
│   │   └── PostalSanta.tsx          # Tarjeta visual de la postal navideña con sello y firma
│   └── lib/
│       ├── firestore.ts             # Cliente Firestore ADC (solo servidor) para colección cartas
│       ├── santa.ts                 # Constantes, tipos, rarezas y utilidades de dominio
│       └── store.ts                 # Almacén en memoria legado (sin uso activo tras migrar a Firestore)
├── .dockerignore                    # Exclusiones para el contexto de Docker
├── .gcloudignore                    # Exclusiones para despliegue con gcloud
├── .gitignore                       # Reglas estándar de Next.js + archivos .env*
├── Dockerfile                       # Build multi-etapa para producción en 0.0.0.0:8080
├── eslint.config.mjs                # Configuración flat de ESLint 9 para Next.js y TypeScript
├── next.config.ts                   # output: "standalone" y serverExternalPackages
├── package.json                     # Dependencias y scripts (dev, build, start, lint)
├── postcss.config.mjs               # Plugin @tailwindcss/postcss
├── README.md                        # Resumen público de producción, Firestore y System Prompt
├── SPEC.md                          # Especificación técnica del proyecto
└── tsconfig.json                    # Configuración estricta de TypeScript y alias @/*
```

---

## 5. Cómo correr en local

### Requisitos previos
- **Node.js 22** o superior (verificado con Node.js 24) y **npm**.
- Para ejecutar llamadas reales a Vertex AI y Cloud Firestore desde local, credenciales ADC configuradas:
  ```bash
  gcloud auth application-default login
  ```

### Pasos para desarrollo
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

### Comandos de verificación y producción local
```bash
npm run lint          # Verifica reglas de ESLint
npx tsc --noEmit      # Verifica tipos de TypeScript
npm run build         # Genera el build de producción y .next/standalone/server.js
npm run start         # Inicia Next.js en modo producción
```

### Probar el contenedor Docker en local (puerto 8080)
```bash
docker build -t correspondencia-santa .
docker run --rm -p 8080:8080 correspondencia-santa
```
Luego abre [http://localhost:8080](http://localhost:8080).

---

## 6. Cómo desplegar en Cloud Run

- **URL en producción**: [https://correspondencia-santa-u3q7l4pl2q-uc.a.run.app](https://correspondencia-santa-u3q7l4pl2q-uc.a.run.app)

El proyecto incluye `output: "standalone"` y `serverExternalPackages: ["@google-cloud/firestore"]` en `next.config.ts`, un `Dockerfile` multi-etapa optimizado para el puerto `8080` (`HOSTNAME="0.0.0.0"`) y `.gcloudignore` para omitir `node_modules`, `.next`, `.git` y `.env*`.

1. Autenticarse y seleccionar el proyecto de Google Cloud:
   ```bash
   gcloud auth login
   gcloud config set project <TU-PROJECT-ID>
   ```
2. Habilitar los servicios necesarios (si es la primera vez):
   ```bash
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com aiplatform.googleapis.com firestore.googleapis.com
   ```
3. Asegurar que la cuenta de servicio de Cloud Run tenga permisos de:
   - Vertex AI (`roles/aiplatform.user`)
   - Cloud Firestore (`roles/datastore.user`)
4. Desplegar directamente desde la raíz del repositorio:
   ```bash
   gcloud run deploy correspondencia-santa --source . --region us-central1 --allow-unauthenticated
   ```
   Cloud Run construirá la imagen usando el `Dockerfile` del proyecto, ejecutará `node server.js` como usuario no privilegiado `nextjs` y expondrá el servicio en el puerto `8080`.

---

## 7. Decisiones tomadas

- **Generación con Gemini en Vertex AI (`src/app/api/carta/route.ts`)**: `POST /api/carta` utiliza `@google/genai` con `vertexai: true`, proyecto `<TU-PROJECT-ID>`, ubicación `global` y el modelo `gemini-3.8-flash` definido en constante al inicio del archivo. Devuelve `{ respuesta, carta }`.
- **Cloud Firestore solo en servidor con ADC (`src/lib/firestore.ts`)**: utiliza `@google-cloud/firestore` (declarado en `serverExternalPackages` en `next.config.ts`) mediante Application Default Credentials sin API keys ni archivos JSON de credenciales. Guarda en la colección `cartas` con `FieldValue.serverTimestamp()` en `createdAt`.
- **Guardado resiliente en Firestore**: en `POST /api/carta`, si falla la escritura en Firestore tras generar la respuesta con Gemini, el error se registra en los logs del servidor (`console.error`), pero la respuesta de Santa igualmente se devuelve al cliente (`201`) para no interrumpir la experiencia.
- **Privacidad y proyección en `GET /api/cartas`**: el endpoint usa `export const dynamic = "force-dynamic"`, `Cache-Control: no-store` y `.select("nombre", "ciudad", "respuesta", "rareza", "createdAt")` para devolver únicamente los 20 registros más recientes sin exponer el texto privado `carta`.
- **Sistema de rarezas aleatorias (`src/lib/santa.ts` y `src/components/BuzonPostal.tsx`)**: cada nueva carta recibe una rareza aleatoria (`Comun`, `Rara`, `Súper`, `Ultra`, `Secreta`), normalizada al leer desde Firestore para mantener compatibilidad con registros antiguos sin ese campo.
- **Postal realista, nieve en GPU, contador e identidad visual**:
  - Borde perforado de sello postal y estampilla con `radial-gradient` en CSS puro, tipografía `Caveat` vía `next/font/google` y firma `"Santa Claus, Polo Norte"` desacoplada en `PostalSanta.tsx`.
  - Nieve en el fondo (`NieveFondo.tsx`) como Server Component con CSS puro (`translate3d`, `opacity`, `contain: strict`, 10 copos en móvil, `prefers-reduced-motion`).
  - Contador (`ContadorSanta.tsx`) hidratado de forma segura tras el montaje (`--` en SSR) unido en el bloque superior al cartel «Se Busca» estilo One Piece (`CartelSeBuscaSanta.tsx`) y detalles LEGO en CSS puro y SVG mínimos.

---

## 8. Pendientes

- **Moderación y seguridad en producción**: agregar filtros adicionales de moderación y limitación de peticiones (rate limiting) sobre `POST /api/carta`.
- **Pruebas automatizadas**: añadir pruebas unitarias/E2E (por ejemplo, mocks de Vertex AI y emulador de Firestore) para validar el flujo completo en CI.
- **Limpieza de código legado**: retirar `src/lib/store.ts` y las plantillas estáticas no usadas en `src/lib/santa.ts` si ya no se necesitan como referencia.
