# 🎉 Sistema de Sorteo - Cena de Gala

> Aplicación web para sorteo aleatorio y asignación de 400 comensales en 40 mesas de 10 personas cada una, con visualización interactiva y confirmación automática por email.

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Demo**: [Ver aplicación en vivo](#) (añade tu URL de deployment aquí)
**Repositorio**: https://github.com/RicardoGestiona/mesas-cena

## 📑 Tabla de Contenidos

- [Características](#-características)
- [Vista Previa](#-vista-previa)
- [Tecnologías](#-tecnologías)
- [Cómo usar](#️-cómo-usar)
- [Flujo de Usuario](#-flujo-de-usuario)
- [Comensales de Prueba](#-comensales-de-prueba)
- [Estructura de Datos](#-estructura-de-datos)
- [Algoritmo Técnico](#-algoritmo-técnico)
- [API Reference](#-api-reference)
- [Diseño](#-diseño)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Personalización](#-personalización)
- [Deploy](#-deploy)
- [Troubleshooting](#-troubleshooting)
- [Contribuir](#-contribuir)
- [Licencia](#-licencia)

## 🚀 Características

- ✅ **400 comensales** distribuidos siguiendo convención MECE (Mutuamente Excluyentes, Colectivamente Exhaustivos)
- ✅ **40 mesas** de 10 personas cada una
- ✅ **Sorteo aleatorio** con semilla fija (reproducible)
- ✅ **Búsqueda por nombre + email**
- ✅ **Croquis de sala** con ubicación de mesas
- ✅ **Visualización de mesa** circular con sillas numeradas
- ✅ **Lista de compañeros** de mesa
- ✅ **Envío de email** con toda la información

## 🖼️ Vista Previa

### Pantalla Principal
```
┌─────────────────────────────────────┐
│     Cena de Gala 2024              │
│  Encuentra tu mesa y compañeros    │
│                                     │
│  ┌───────────────────────────────┐ │
│  │ Nombre: [____________]        │ │
│  │ Email:  [____________]        │ │
│  │ [    Buscar mi mesa    ]      │ │
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

### Resultado de Búsqueda
```
┌─────────────────────────────────────┐
│    ✅ Hola, María García            │
│                                     │
│      🪑 Mesa 15 - Silla 3          │
│                                     │
│  📍 Ubicación en la sala            │
│  [Grid visual 8x5 con mesas]       │
│                                     │
│  👥 Tus compañeros de mesa          │
│  • Carlos Rodríguez                 │
│  • Ana Martínez                     │
│  • José López                       │
│  ... (7 más)                        │
│                                     │
│  ✉️ Email enviado correctamente    │
└─────────────────────────────────────┘
```

## 📦 Tecnologías

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **Nodemailer** (emails)

## 🏃‍♂️ Cómo usar

### 1. Instalación

```bash
npm install
```

### 2. Configurar email (opcional)

Si quieres enviar emails reales, crea un archivo `.env`:

```bash
cp .env.example .env
```

Edita `.env` con tus credenciales SMTP:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-email@gmail.com
SMTP_PASS=tu-app-password
SMTP_FROM="Cena de Gala" <cena@evento.com>
```

**Nota**: Sin configurar SMTP, el botón "Enviar a mi correo" simulará el envío.

### 3. Ejecutar

```bash
npm run dev
```

Abre http://localhost:3000

## 🔄 Flujo de Usuario

1. **Inicio**: Usuario accede a la aplicación
2. **Ingreso de datos**: Introduce su nombre completo y email de registro
3. **Validación**: Sistema valida:
   - Email exacto (case-insensitive)
   - Nombre parcial (permite variaciones)
4. **Búsqueda**: API busca al comensal en el sorteo pre-generado
5. **Visualización**: Se muestra:
   - Número de mesa y silla asignados
   - Croquis de la sala con mesa resaltada
   - Mesa circular con posición del usuario
   - Lista de 9 compañeros de mesa
6. **Confirmación**: Email automático enviado con toda la información
7. **Persistencia**: La asignación es determinista (mismo resultado siempre)

### Diagrama de Flujo

```mermaid
graph TD
    A[Usuario accede] --> B[Ingresa nombre + email]
    B --> C{Validación}
    C -->|Inválido| D[Muestra error]
    D --> B
    C -->|Válido| E[Buscar en sorteo]
    E -->|No encontrado| F[Error: No existe]
    E -->|Encontrado| G[Mostrar asignación]
    G --> H[Enviar email automático]
    H --> I[Confirmación visual]
```

## 🧪 Comensales de prueba

Algunos ejemplos para probar:

| Nombre | Email |
|--------|-------|
| María García | maria.garcia@email.com |
| Carlos Rodríguez | carlos.rodriguez@email.com |
| Ana Martínez | ana.martinez@email.com |
| José López | jose.lopez@email.com |
| Laura González | laura.gonzalez@email.com |

**Patrón de emails**: `[nombre].[apellido]@email.com` (todo en minúsculas)

## 📊 Estructura de datos

### Comensales (MECE)

- **400 personas únicas** generadas combinando:
  - 40 nombres diferentes
  - 40 apellidos diferentes
  - Sufijos numéricos cuando es necesario

Esto garantiza:
- ✅ **Mutuamente Excluyentes**: Cada persona aparece una sola vez
- ✅ **Colectivamente Exhaustivos**: Todos los 400 comensales están incluidos

### Sorteo

- **Algoritmo**: Fisher-Yates con semilla fija (`20241215`)
- **Resultado**: Asignación determinista (todos ven la misma distribución)
- **Distribución**: Completamente aleatoria pero reproducible

### Mesas

- **Total**: 40 mesas
- **Capacidad**: 10 personas por mesa
- **Distribución sala**: 8 filas × 5 columnas

## 🧮 Algoritmo Técnico

### Generador de Números Pseudoaleatorios (LCG)

El sistema utiliza un **Linear Congruential Generator** para garantizar reproducibilidad:

```typescript
function seededRandom(seed: number): () => number {
  return function() {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
}
```

**Parámetros**:
- Multiplicador: `1103515245`
- Incremento: `12345`
- Módulo: `2^31 - 1` (0x7fffffff)
- Semilla inicial: `20241215` (fecha del evento)

### Fisher-Yates Shuffle

Algoritmo de mezcla aleatoria implementado con la semilla fija:

```typescript
function seededShuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
```

**Características**:
- Complejidad: O(n)
- Distribución uniforme garantizada
- Reproducible con misma semilla
- Sin bias en la selección

### Proceso de Asignación

1. **Generación de comensales**: 400 personas únicas (40 nombres × 40 apellidos)
2. **Mezcla aleatoria**: Fisher-Yates con semilla `20241215`
3. **Asignación secuencial**:
   - Mesa = `⌊índice / 10⌋ + 1`
   - Silla = `(índice % 10) + 1`
4. **Cache en memoria**: Las asignaciones se generan una vez al inicio

## 🔌 API Reference

### POST `/api/buscar`

Busca un comensal por nombre y email.

**Request**:
```json
{
  "nombre": "María García",
  "email": "maria.garcia@email.com"
}
```

**Response (200 OK)**:
```json
{
  "asignacion": {
    "comensal": {
      "id": 1,
      "nombre": "María García",
      "email": "maria.garcia@email.com"
    },
    "mesa": 15,
    "silla": 3
  },
  "companeros": [
    {
      "id": 2,
      "nombre": "Carlos Rodríguez",
      "email": "carlos.rodriguez@email.com"
    },
    // ... 8 compañeros más
  ]
}
```

**Errores**:
- `400`: Nombre o email faltante
- `404`: Comensal no encontrado
- `500`: Error interno del servidor

### POST `/api/enviar-email`

Envía email de confirmación con la asignación.

**Request**:
```json
{
  "email": "maria.garcia@email.com",
  "nombre": "María García",
  "mesa": 15,
  "silla": 3,
  "companeros": [...]
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Email enviado correctamente"
}
```

**Nota**: Si no hay configuración SMTP, retorna success pero solo registra en log.

**Errores**:
- `500`: Error al enviar email

## 🎨 Diseño

- **Frontend moderno**: Tailwind CSS con gradientes y animaciones
- **Responsive**: Adaptado para móvil y desktop
- **Accesible**: Colores con buen contraste
- **Interactivo**: Hover effects y transiciones suaves

## 📁 Estructura del proyecto

```
mesas-cena/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── buscar/route.ts        # API búsqueda
│   │   │   └── enviar-email/route.ts  # API emails
│   │   ├── globals.css                # Estilos globales
│   │   ├── layout.tsx                 # Layout raíz
│   │   └── page.tsx                   # Página principal
│   ├── components/
│   │   ├── CroquisSala.tsx            # Croquis de sala
│   │   └── MesaVisualizacion.tsx      # Mesa circular
│   └── lib/
│       ├── comensales.ts              # Datos 400 comensales
│       └── sorteo.ts                  # Lógica de sorteo
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## 🔧 Personalización

### Cambiar semilla del sorteo

En `src/lib/sorteo.ts`, modifica:

```typescript
const SEED = 20241215; // Tu fecha/número
```

### Añadir más comensales

En `src/lib/comensales.ts`, añade nombres/apellidos o cambia el bucle:

```typescript
for (let i = 0; i < 500; i++) { // Cambiar 400 a 500
  // ...
}
```

Ajusta también:
```typescript
export const TOTAL_MESAS = 50;  // 500 / 10
```

## 📧 Email

**Envío automático**: Cuando un comensal busca su mesa, el sistema envía automáticamente un email con toda la información.

El email incluye:
- ✉️ **HTML responsive** con estilos inline
- 📍 **Número de mesa** destacado
- 🪑 **Número de silla**
- 👥 **Lista de compañeros**

**Nota**: Cada email se envía solo cuando el comensal realiza la consulta (no se envían masivamente).

## 🚀 Deploy

### Vercel (recomendado)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/RicardoGestiona/mesas-cena)

**Pasos**:

1. **Conectar repositorio**:
   ```bash
   npm run build  # Verificar que funciona localmente
   ```

2. **Configurar en Vercel**:
   - Framework Preset: `Next.js`
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

3. **Variables de entorno** (opcional para emails):
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=tu-email@gmail.com
   SMTP_PASS=tu-app-password
   SMTP_FROM="Cena de Gala" <cena@evento.com>
   ```

4. **Deploy**:
   - Push a `main` → Auto-deploy
   - O usa Vercel CLI: `vercel --prod`

### Netlify

```bash
# Build
npm run build

# Deploy
netlify deploy --prod --dir=.next
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t mesas-cena .
docker run -p 3000:3000 mesas-cena
```

### Otras plataformas

Cualquier plataforma que soporte Next.js:
- **Railway**: Detección automática
- **Render**: Build: `npm run build`, Start: `npm start`
- **Fly.io**: Compatible con Docker
- **AWS Amplify**: Soporte nativo Next.js

## 🐛 Troubleshooting

### Error: "No se encontró ningún comensal"

**Causa**: Email o nombre no coinciden exactamente.

**Solución**:
1. Verifica que el email esté en minúsculas
2. Intenta con el nombre sin acentos
3. Revisa el archivo `EJEMPLOS_COMENSALES.md` para ver el formato correcto
4. Comprueba que el email sigue el patrón: `nombre.apellido@email.com`

### Error: "Error al enviar email"

**Causa**: Configuración SMTP incorrecta o faltante.

**Solución**:
1. Verifica las variables de entorno en `.env`:
   ```bash
   cat .env  # Verificar que existen
   ```
2. Si usas Gmail, asegúrate de usar una "App Password", no tu contraseña normal
3. Revisa los logs del servidor: `npm run dev` (ver consola)
4. **Sin SMTP**: La app funciona igual, solo no enviará emails reales

### Error: "Module not found"

**Causa**: Dependencias no instaladas.

**Solución**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: "Port 3000 already in use"

**Causa**: Puerto ocupado por otro proceso.

**Solución**:
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# O usa otro puerto
PORT=3001 npm run dev
```

### Problemas de Build

**Síntoma**: Error en `npm run build`

**Solución**:
```bash
# Limpiar cache de Next.js
rm -rf .next

# Reinstalar dependencias
npm ci

# Build nuevamente
npm run build
```

### Emails no llegan

**Posibles causas**:
1. **SMTP no configurado**: Revisa `.env`
2. **Firewall**: Verifica que el puerto 587 esté abierto
3. **Spam**: Revisa carpeta de spam del destinatario
4. **Límites de envío**: Gmail tiene límites diarios (500/día aprox)

**Debug**:
```bash
# Revisar logs en consola
npm run dev
# Buscar línea: "Email que se enviaría a: ..."
```

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Aquí te explicamos cómo:

### Guía rápida

1. **Fork** el repositorio
2. **Crea una rama** para tu feature:
   ```bash
   git checkout -b feature/nueva-funcionalidad
   ```
3. **Haz commit** de tus cambios:
   ```bash
   git commit -m "feat: añadir nueva funcionalidad"
   ```
4. **Push** a tu rama:
   ```bash
   git push origin feature/nueva-funcionalidad
   ```
5. **Abre un Pull Request**

### Convenciones de Commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` Nueva funcionalidad
- `fix:` Corrección de bug
- `docs:` Cambios en documentación
- `style:` Formato, punto y coma, etc (no afecta código)
- `refactor:` Refactoring de código
- `test:` Añadir tests
- `chore:` Cambios en build, herramientas, etc

### Reportar Issues

Para reportar bugs o sugerir mejoras:

1. Ve a [Issues](https://github.com/RicardoGestiona/mesas-cena/issues)
2. Busca si ya existe un issue similar
3. Si no existe, crea uno nuevo con:
   - Título descriptivo
   - Descripción detallada del problema
   - Pasos para reproducir (si es un bug)
   - Screenshots (si aplica)
   - Entorno (navegador, OS, versión de Node)

### Ideas para contribuir

- 🌍 **Internacionalización**: Soporte multi-idioma
- 📱 **PWA**: Convertir en Progressive Web App
- 📊 **Analytics**: Dashboard para organizadores
- 🎨 **Temas**: Dark mode, temas personalizables
- 🔒 **Auth**: Sistema de login para organizadores
- 📤 **Export**: Exportar listados a PDF/Excel
- 🔔 **Recordatorios**: Sistema de recordatorios automáticos
- ♿ **Accesibilidad**: Mejorar ARIA labels y navegación por teclado

## 📝 Licencia

MIT License - Copyright (c) 2024

Úsalo libremente para tu evento. Ver [LICENSE](LICENSE) para más detalles.

---

## 📞 Contacto y Soporte

- **Issues**: [GitHub Issues](https://github.com/RicardoGestiona/mesas-cena/issues)
- **Discusiones**: [GitHub Discussions](https://github.com/RicardoGestiona/mesas-cena/discussions)
- **Email**: Para consultas privadas sobre el evento

---

**Hecho con ❤️ para eventos memorables**

¿Te ha sido útil? ⭐ Dale una estrella al repositorio!
