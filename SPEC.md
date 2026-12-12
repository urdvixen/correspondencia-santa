# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña en español donde cualquier persona puede escribir y enviar una carta a Santa Claus, recibir al instante una respuesta personalizada en formato de postal del Polo Norte y consultar las cartas recientes enviadas al buzón.

El proyecto está diseñado desde el inicio con una arquitectura limpia y lista para empaquetarse en contenedor y desplegarse en **Google Cloud Run**.

---

## 2. Stack técnico

| Capa | Tecnología | Detalle |
| :--- | :--- | :--- |
| Framework web | **Next.js 16** (`^16.5.1`) | App Router, Route Handlers y `output: "standalone"` |
| Librería UI | **React 19** (`^19.3.1`) | Componentes cliente interactivos |
| Lenguaje | **TypeScript** (`^6.0.3`) | Configuración con `"strict": true` |
| Estilos | **Tailwind CSS v4** (`^4.3.5`) | Integrado mediante `@tailwindcss/postcss` |
| Tipografía | **`next/font/google`** | `Lora` (títulos), `Plus Jakarta Sans` (formularios y lectura) y `Caveat` (manuscrita para la postal y firma) |
| Calidad de código | **ESLint 9** (`^9.39.5`) | Configuración `eslint-config-next/core-web-vitals` y `eslint-config-next/typescript` |
| Contenedor / Runtime | **Node.js 22 Alpine** | `Dockerfile` multi-etapa escuchando en `0.0.0.0:8080` |

---

## 3. Funcionalidades

La interfaz principal (`src/app/page.tsx`) se organiza en un diseño responsivo de **dos paneles** (una columna en móvil, dos columnas `lg:grid-cols-12` en escritorio) con estética navideña cálida y alto contraste.

### Formulario (`src/components/FormularioCarta.tsx`)
- **Tres campos obligatorios**:
  - **Tu nombre** (`maxLength={80}`).
  - **Tu ciudad** (`maxLength={80}`).
  - **Tu carta para Santa** (`maxLength={500}`) con contador de caracteres en tiempo real (`X / 500`).
- **Chips de sugerencias rápidas**: 5 botones con ideas navideñas preescritas (*Paz y familia*, *Saludo a los elfos*, *Para Rodolfo*, *Un deseo especial*, *Año nuevo con luz*) que rellenan el campo de la carta con un clic.
- **Validación y envío**: valida campos vacíos y longitud máxima tanto en el cliente como en `POST /api/carta`. El botón **"Enviar carta al Polo Norte"** se deshabilita mientras la solicitud está en curso.

### Postal (`src/components/BuzonPostal.tsx` y `src/components/PostalSanta.tsx`)
- **Pestaña "Postal de Santa"**:
  - Al enviar una carta, muestra el estado de carga **"Los elfos están entregando tu carta..."** con animación ligera (`transform` / `opacity`).
  - Al completarse el envío, despliega la respuesta de Santa con apariencia de postal real del **Correo Aéreo del Polo Norte**:
    - Borde perimetral perforado tipo sello postal en los 4 lados, estampilla navideña y matasellos oficial del Polo Norte.
    - Cuerpo del mensaje en **tipografía manuscrita** (`Caveat`) con alto contraste y tamaño legible tanto en escritorio como en celular.
    - Firma manuscrita dedicada **"Santa Claus, Polo Norte"** al cierre de la postal, acompañada de una copia de la carta enviada.

### Cartas recientes (`src/components/BuzonPostal.tsx` y `src/app/api/carta/route.ts`)
- **Pestaña "Cartas recientes"**:
  - Consulta `GET /api/carta` al cargar la página y actualiza el listado tras cada envío exitoso.
  - Muestra las cartas guardadas en orden cronológico inverso (nombre, ciudad, fecha/hora y texto de la carta).
  - Incluye el botón **"Ver postal de Santa"** en cada entrada para cargar y visualizar nuevamente su postal en la pestaña principal.

### Animación sutil de nieve en el fondo (`src/components/NieveFondo.tsx`)
- **Capa decorativa detrás del contenido**: se renderiza como una capa fija (`z-0`, `pointer-events-none`, `aria-hidden="true"`) detrás del contenido principal (`z-10`) para que los copos nunca interfieran con los clics ni se superpongan al texto, formularios o postales, manteniendo intacta la legibilidad y el contraste.
- **CSS puro compuesto en GPU**: implementada sin JavaScript en el hilo principal (sin `requestAnimationFrame`, `<canvas>` ni estado en cliente), animando únicamente `transform: translate3d(...)` y `opacity`.
- **Optimizada para celular**: muestra 18 copos suaves en pantallas medianas/grandes y limita la renderización a 10 copos en dispositivos móviles (`hidden sm:block`), con aislamiento de pintura/layout (`contain: strict`) y sin filtros `blur` ni sombras costosas.
- **Accesibilidad**: respeta `prefers-reduced-motion: reduce`, ocultando la animación por completo cuando el usuario prefiere movimiento reducido.

### Contador para la llegada de Santa (`src/components/ContadorSanta.tsx`)
- **Cuenta regresiva en tiempo real**: muestra días, horas, minutos y segundos restantes hasta el **25 de diciembre a las 00:00** en la hora local del usuario (si ya pasó Navidad, apunta automáticamente al 25 de diciembre del año siguiente; durante el 25 de diciembre muestra un mensaje festivo especial).
- **Bloques estilo ladrillo LEGO**: cada unidad se presenta como un ladrillo con *studs* superiores y tipografía numérica `tabular-nums`. El cálculo se inicia en cliente tras el montaje para evitar inconsistencias de hidratación SSR/CSR y mantener la estabilidad visual (CLS = 0).

### Toque visual de temática LEGO
- **Acentos de bloques en toda la interfaz**: cenefa superior decorativa con *studs* en el encabezado, ícono SVG ligero de ladrillo navideño, tarjetas con relieve inferior (`border-b-4`), detalles de *studs* en los encabezados y botones/chips con respuesta táctil (`active:translate-y-0.5`).
- **Equilibrio visual**: preserva el contraste WCAG AA+, la legibilidad en celular, la estética realista de sello postal y tipografía manuscrita en `PostalSanta.tsx` y el rendimiento ligero de `NieveFondo.tsx`.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── public/
│   └── favicon.svg                  # Ícono SVG navideño de la aplicación
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── carta/
│   │   │       └── route.ts         # Endpoints GET y POST /api/carta
│   │   ├── globals.css              # Tailwind v4, fuentes y estilos de borde/animación postal
│   │   ├── layout.tsx               # Layout raíz, metadatos en español y fuentes Google
│   │   └── page.tsx                 # Interfaz principal en dos paneles
│   ├── components/
│   │   ├── BuzonPostal.tsx          # Panel derecho con pestañas "Postal de Santa" y "Cartas recientes"
│   │   ├── ContadorSanta.tsx        # Cuenta regresiva navideña en bloques estilo LEGO
│   │   ├── FormularioCarta.tsx      # Panel izquierdo con formulario, contador y chips de sugerencias
│   │   ├── NieveFondo.tsx           # Animación sutil de nieve en el fondo (CSS puro)
│   │   └── PostalSanta.tsx          # Tarjeta visual de la postal navideña
│   └── lib/
│       ├── santa.ts                 # Constantes, tipos y generarRespuesta({ nombre, ciudad, carta })
│       └── store.ts                 # Lista en memoria del servidor para las cartas recientes
├── .dockerignore                    # Exclusiones para el contexto de Docker
├── .gcloudignore                    # Exclusiones para despliegue con gcloud
├── .gitignore                       # Reglas estándar de Next.js + archivos .env*
├── Dockerfile                       # Build multi-etapa para producción en 0.0.0.0:8080
├── eslint.config.mjs                # Configuración flat de ESLint 9 para Next.js y TypeScript
├── next.config.ts                   # Configuración de Next.js con output: "standalone"
├── package.json                     # Dependencias y scripts (dev, build, start, lint)
├── postcss.config.mjs               # Plugin @tailwindcss/postcss
├── SPEC.md                          # Especificación técnica del proyecto
└── tsconfig.json                    # Configuración estricta de TypeScript y alias @/*
```

---

## 5. Cómo correr en local

### Requisitos previos
- **Node.js 22** o superior (verificado con Node.js 24) y **npm**.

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

El proyecto incluye `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa optimizado para el puerto `8080` (`HOSTNAME="0.0.0.0"`) y `.gcloudignore` para omitir `node_modules`, `.next`, `.git` y `.env*`.

1. Autenticarse y seleccionar el proyecto de Google Cloud:
   ```bash
   gcloud auth login
   gcloud config set project TU_PROJECT_ID
   gcloud billing projects describe TU_PROJECT_ID
   ```
2. Habilitar los servicios necesarios (si es la primera vez):
   ```bash
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
   ```
3. Desplegar directamente desde la raíz del repositorio:
   ```bash
   gcloud run deploy correspondencia-santa --source . --region us-central1 --allow-unauthenticated
   ```
   Cloud Run construirá la imagen usando el `Dockerfile` del proyecto, ejecutará `node server.js` como usuario no privilegiado `nextjs` y expondrá el servicio en el puerto `8080`.

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas sin IA por ahora (`src/lib/santa.ts`)**: `generarRespuesta({ nombre, ciudad, carta })` es una función `async` aislada que selecciona entre 6 plantillas cálidas en español (evitando repetir la última plantilla usada), incorpora nombre, ciudad y un extracto de la carta, y menciona a los elfos, a Rodolfo y al trineo. Mantenerla `async` y separada permite reemplazarla después por un modelo de IA sin alterar `route.ts` ni la UI.
- **Almacenamiento en memoria (`src/lib/store.ts`)**: las cartas se guardan en un arreglo en memoria respaldado por `globalThis` (para conservar el estado ante recargas HMR en desarrollo) con un límite máximo de **100 cartas**. Es una solución intencionalmente efímera: los datos se pierden al reiniciar el servidor o escalar a múltiples instancias en Cloud Run.
- **Validaciones centralizadas en API y cliente**: las constantes `MAX_CARTA_LENGTH` (`500`), `MAX_NOMBRE_LENGTH` (`80`) y `MAX_CIUDAD_LENGTH` (`80`) se comparten entre `FormularioCarta.tsx` y `src/app/api/carta/route.ts`. El backend devuelve `400` ante JSON inválido, campos vacíos tras `.trim()` o excesos de longitud.
- **Empaquetado `standalone` para Cloud Run**: `next.config.ts` fija `output: "standalone"`, `outputFileTracingRoot` y `turbopack.root` en `process.cwd()`. El `Dockerfile` copia únicamente `.next/standalone`, `.next/static` y `public` en la imagen final `node:22-alpine` ejecutada con el usuario `nextjs` (`UID 1001`).
- **Nieve en el fondo como Server Component + CSS puro (`src/components/NieveFondo.tsx`)**: en lugar de usar `<canvas>` o bucles en JavaScript (`requestAnimationFrame`), se optó por un arreglo estático determinista renderizado en servidor y animado en CSS con `transform: translate3d(...)`, `opacity` y `contain: strict`. Esto evita trabajo en el hilo principal, reduce la densidad a 10 copos en móvil y respeta `prefers-reduced-motion: reduce` sin afectar el contraste ni la interacción.
- **Postal realista en CSS puro y firma desacoplada (`src/components/PostalSanta.tsx` y `src/lib/santa.ts`)**: el borde perforado tipo sello postal y la estampilla se construyen con `radial-gradient` en CSS puro (sin imágenes externas ni filtros costosos) y tipografía `Caveat` vía `next/font/google` (`display: "swap"`). Las plantillas en `src/lib/santa.ts` terminan en el saludo de despedida y la firma **"Santa Claus, Polo Norte"** se renderiza de forma dedicada en `PostalSanta.tsx` para evitar duplicaciones y facilitar la futura transición a IA.
- **Contador con hidratación segura y estética LEGO ligera (`src/components/ContadorSanta.tsx` y `src/app/globals.css`)**: el temporizador inicia con un marcador neutro (`--`) durante el SSR y comienza a actualizarse tras el montaje en el navegador (`setTimeout`/`setInterval`), usando `tabular-nums` para evitar desplazamientos de diseño. Los elementos de temática LEGO se construyen con utilidades CSS puras y SVG mínimos sin dependencias externas ni impacto en el tamaño del bundle.

---

## 8. Pendientes

- **Conectar un modelo de IA para generar las respuestas**: sustituir el cuerpo de `generarRespuesta` en `src/lib/santa.ts` por una llamada a Gemini / Vertex AI (con fallback a las plantillas locales en caso de error o cuota agotada).
- **Persistir las cartas de forma permanente**: reemplazar el almacén en memoria de `src/lib/store.ts` por una base de datos persistente (por ejemplo, Cloud Firestore o Cloud SQL / PostgreSQL) para conservar las cartas entre reinicios y compartir el buzón entre todas las réplicas de Cloud Run.
- **Endurecimiento para producción pública (opcional)**: agregar moderación de contenido en las cartas mostradas en "Cartas recientes", limitación de peticiones (rate limiting) en `POST /api/carta` y pruebas automatizadas E2E/unitarias.
