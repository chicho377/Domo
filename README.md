# 🌿 Domo del Bosque — Glamping Website

MVP completo para reservas de glamping. Next.js + Supabase + Vercel.

## Stack
- **Frontend**: Next.js 15 (App Router) + TypeScript
- **Estilos**: Tailwind CSS + CSS Variables
- **Base de datos**: Supabase (PostgreSQL)
- **Deploy**: Vercel

## Estructura
```
app/
  page.tsx          — Landing page pública
  admin/page.tsx    — Panel de administración
  api/
    reservations/   — CRUD de reservas
    blocked-dates/  — Gestión de fechas bloqueadas
components/
  Hero.tsx          — Sección principal con CTA
  Features.tsx      — Amenidades del domo
  Gallery.tsx       — Galería de fotos
  BookingSection.tsx — Sistema de reservas completo
  BookingCalendar.tsx — Calendario interactivo
  BookingForm.tsx   — Formulario de datos del huésped
  Reviews.tsx       — Testimonios
  Footer.tsx        — Pie de página
supabase/
  schema.sql        — SQL para crear las tablas
```

## Configuración inicial

### 1. Crea tu proyecto en Supabase
1. Ve a [supabase.com](https://supabase.com) y crea un proyecto gratuito
2. En el SQL Editor, ejecuta el contenido de `supabase/schema.sql`
3. Copia tus credenciales desde: Project Settings > API

### 2. Configura variables de entorno
```bash
cp .env.local.example .env.local
# Edita .env.local con tus credenciales de Supabase
```

### 3. Desarrollo local
```bash
npm install
npm run dev
# Abre http://localhost:3000
# Panel admin en http://localhost:3000/admin
```

## Deploy en Vercel

1. Sube el proyecto a GitHub
2. Importa en [vercel.com](https://vercel.com)
3. En Vercel → Settings → Environment Variables, agrega:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Deploy automático ✓

## Personalización

### Fotos reales
Reemplaza los placeholders en `components/Gallery.tsx` con:
```tsx
<Image src="/gallery/foto1.jpg" alt="El domo" fill />
```
Sube tus fotos a `public/gallery/`

### Precios
Edita en `components/BookingSection.tsx`:
```ts
const PRICE_PER_NIGHT = 120; // Precio entre semana
// Fin de semana: $150 (se calcula automáticamente)
```

### Contacto
Busca y reemplaza `50688888888` con tu número de WhatsApp.
Reemplaza `hola@domobosque.cr` con tu correo.

### Panel admin
Accede en `/admin`. Para protegerlo con contraseña, agrega Supabase Auth
o Next.js middleware con una variable de entorno `ADMIN_PASSWORD`.

## Próximos pasos (Fase 2)
- [ ] Autenticación en panel admin
- [ ] Notificaciones por email (Resend)
- [ ] Pagos con Stripe
- [ ] SINPE Móvil manual / automático
- [ ] Multi-mes en calendario
- [ ] Integración Google Calendar
