# 🎉 Sistema de Sorteo - Cena de Gala

Aplicación web para sorteo aleatorio de 400 comensales en mesas de 10 personas.

## 🚀 Características

- ✅ **400 comensales** distribuidos siguiendo convención MECE (Mutuamente Excluyentes, Colectivamente Exhaustivos)
- ✅ **40 mesas** de 10 personas cada una
- ✅ **Sorteo aleatorio** con semilla fija (reproducible)
- ✅ **Búsqueda por nombre + email**
- ✅ **Croquis de sala** con ubicación de mesas
- ✅ **Visualización de mesa** circular con sillas numeradas
- ✅ **Lista de compañeros** de mesa
- ✅ **Envío de email** con toda la información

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

```bash
npm run build
# Deploy to Vercel
```

### Otras plataformas

1. Build: `npm run build`
2. Start: `npm start`
3. Puerto por defecto: `3000`

## 📝 Licencia

MIT - Úsalo libremente para tu evento

---

**¿Preguntas?** Abre un issue o contacta al organizador del evento.
