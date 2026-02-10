# 🥋 Plataforma de Artes Marciales Uruguay

Plataforma web completa para descubrir escuelas de artes marciales en Uruguay. Con búsqueda por disciplina, vista de mapa interactivo **100% gratuito** y monetización con Google Ads.

## ✨ Características

- ✅ **Búsqueda por disciplina** - Filtros por disciplina, ciudad y búsqueda por texto
- ✅ **Mapa interactivo gratuito** - Leaflet con OpenStreetMap (sin costos ni API keys)
- ✅ **Páginas de detalle** - Información completa: dirección, horarios, precios, contacto
- ✅ **Google Ads integrado** - Sidebars y banners responsive
- ✅ **Firebase Firestore** - Base de datos en tiempo real y escalable
- ✅ **Diseño temático** - Paleta de colores inspirada en artes marciales (rojos, negros, dorados)
- ✅ **Fondo animado** - Patrón sutil de artes marciales con animaciones
- ✅ **Responsive** - Optimizado para móvil, tablet y desktop
- ✅ **SEO Optimizado** - Metadata, SSG para páginas estáticas

## 🚀 Quick Start

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copia el archivo `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

**¡NOTA IMPORTANTE!** La aplicación funciona **SIN configurar nada**:
- ✅ El mapa usa OpenStreetMap (gratis, sin API key)
- ✅ Datos de ejemplo precargados
- ✅ Todo listo para ejecutar

Edita `.env.local` solo si quieres conectar Firebase o Google Ads:

#### Firebase (OPCIONAL - ya tiene datos de ejemplo)
1. Ir a [Firebase Console](https://console.firebase.google.com/)
2. Crear nuevo proyecto o usar uno existente
3. Ir a Project Settings → General → Your apps
4. Agregar una Web App
5. Copiar las credenciales de configuración a `.env.local`

```env
NEXT_PUBLIC_FIREBASE_API_KEY=tu-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu-proyecto-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

#### Google AdSense (OPCIONAL - para monetización)
1. Crear cuenta en [Google AdSense](https://www.google.com/adsense)
2. Obtener tu Publisher ID (ca-pub-XXXXXXXX)
3. Copiar a `.env.local`

```env
NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
```

### 3. Iniciar servidor de desarrollo

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

## 🗺️ Mapa Gratuito con Leaflet

Esta plataforma usa **Leaflet** con **OpenStreetMap** que es:
- ✅ **100% Gratuito** - Sin límites de uso
- ✅ **Sin API Keys** - No necesitas registrarte
- ✅ **Sin costos ocultos** - Completamente gratis para siempre
- ✅ **Open Source** - Mapas mantenidos por la comunidad

**Ventajas sobre Google Maps:**
- No necesitas tarjeta de crédito
- No hay límites mensuales
- No tienes que preocuparte por facturación
- Funciona de inmediato sin configuración

## 📁 Estructura del Proyecto

```
src/
├── app/                          # Next.js App Router
│   ├── page.tsx                 # Página de inicio
│   ├── escuelas/
│   │   ├── page.tsx             # Listado de escuelas
│   │   └── [slug]/
│   │       └── page.tsx         # Detalle de escuela
│   ├── disciplinas/
│   │   ├── page.tsx             # Listado de disciplinas
│   │   └── [slug]/
│   │       └── page.tsx         # Escuelas por disciplina
│   └── mapa/
│       └── page.tsx             # Vista de mapa
├── components/
│   ├── layout/                  # Header, Footer, AdSlot
│   ├── map/                     # Componente de mapa
│   ├── schools/                 # Tarjetas de escuelas
│   └── search/                  # Barra de búsqueda
├── lib/
│   ├── firebase.ts              # Configuración de Firebase
│   └── schoolService.ts         # Funciones para Firestore
├── types/
│   └── school.ts                # Tipos TypeScript
└── data/
    └── sampleSchools.ts         # Datos de ejemplo
```

## 🔥 Configurar Firebase

### Crear colección de escuelas

1. Ir a Firebase Console → Firestore Database
2. Crear colección `schools`
3. Opción A: Agregar escuelas manualmente desde la consola
4. Opción B: Importar datos desde el código (ver abajo)

### Importar datos de ejemplo

Puedes usar los datos de ejemplo en `src/data/sampleSchools.ts`. Para importarlos:

1. Crear un archivo `scripts/importData.ts`:

```typescript
import { db } from '../src/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { SAMPLE_SCHOOLS } from '../src/data/sampleSchools';

async function importSchools() {
  const schoolsRef = collection(db, 'schools');
  
  for (const school of SAMPLE_SCHOOLS) {
    const { id, ...schoolData } = school;
    await addDoc(schoolsRef, schoolData);
    console.log(`Importada: ${school.name}`);
  }
  
  console.log('Importación completada!');
}

importSchools();
```

2. Ejecutar: `npx tsx scripts/importData.ts`

### Estructura del documento de escuela en Firestore

```typescript
{
  name: string;
  slug: string;
  address: string;
  city: string;
  department: string;
  latitude: number;
  longitude: number;
  description: string;
  disciplines: string[];
  phone?: string;
  email?: string;
  whatsapp?: string;
  website?: string;
  instagram?: string;
  facebook?: string;
  schedule?: {
    [dia: string]: string[];
  };
  priceRange?: string;
  ageGroups?: string[];
  amenities?: string[];
  verified: boolean;
  createdAt: string;
  updatedAt: string;
}
```

## 🗺️ Funcionalidades Principales

### Búsqueda de Escuelas
- Filtro por disciplina (Karate, Judo, Taekwondo, etc.)
- Filtro por ciudad/departamento
- Búsqueda por texto (nombre, descripción)

### Vista de Mapa
- Mapa interactivo con Google Maps
- Marcadores para cada escuela
- Info window con información básica
- Click para ir a la página de detalle

### Página de Detalle
- Información completa de la escuela
- Horarios de clases
- Precios (opcional)
- Mapa de ubicación
- Contacto directo (teléfono, WhatsApp, email, redes sociales)
- Edades que acepta
- Facilidades disponibles

### Google Ads
- Sidebars en desktop (izquierdo y derecho)
- Banners en móvil
- Integración automática

## 📊 Agregar Nuevas Escuelas

### Opción 1: Manualmente en Firebase Console
1. Ir a Firestore → schools
2. Add document
3. Completar los campos

### Opción 2: Crear formulario de registro (futuro)
```typescript
// Ejemplo de función para agregar escuela
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

async function addSchool(schoolData) {
  const schoolsRef = collection(db, 'schools');
  await addDoc(schoolsRef, {
    ...schoolData,
    verified: false, // Requiere validación
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
}
```

## 🎨 Personalización

### Cambiar colores
Editar `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Cambiar estos valores
        500: '#3b82f6',
        600: '#2563eb',
        700: '#1d4ed8',
      }
    }
  }
}
```

### Agregar disciplinas
Editar `src/types/school.ts`:

```typescript
export const DISCIPLINES: Discipline[] = [
  // Agregar nueva disciplina aquí
  { 
    id: '11', 
    name: 'Krav Maga', 
    slug: 'krav-maga', 
    icon: '⚔️', 
    description: 'Sistema de defensa personal israelí' 
  },
];
```

## 🚀 Deploy en Producción

### Vercel (Recomendado)

1. Push a GitHub
2. Ir a [vercel.com](https://vercel.com)
3. Import project desde GitHub
4. Agregar variables de entorno:
   - NEXT_PUBLIC_FIREBASE_API_KEY
   - NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
   - NEXT_PUBLIC_FIREBASE_PROJECT_ID
   - NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
   - NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
   - NEXT_PUBLIC_FIREBASE_APP_ID
   - NEXT_PUBLIC_GOOGLE_MAPS_KEY
   - NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT
5. Deploy!

## 📈 Mejoras Futuras (Escalabilidad)

✅ **Ya implementado:**
- Estructura escalable con Firebase
- Componentes reutilizables
- SEO optimizado
- Responsive design

🔜 **Para implementar:**
- [ ] Formulario público para que escuelas se registren
- [ ] Panel de administración para aprobar/rechazar escuelas
- [ ] Sistema de reviews y ratings
- [ ] Búsqueda por geolocalización (escuelas cercanas)
- [ ] Filtros avanzados (precio, edad, facilidades)
- [ ] Autenticación para dueños de escuelas
- [ ] Dashboard para editar información
- [ ] Analytics de visitas por escuela
- [ ] Sistema de favoritos
- [ ] Comparador de escuelas

## 🐛 Troubleshooting

### Error: Firebase no está configurado
- Verificar que `.env.local` existe y tiene las credenciales correctas
- Reiniciar el servidor (`npm run dev`)

### El mapa no se muestra
- Verificar que `NEXT_PUBLIC_GOOGLE_MAPS_KEY` está configurada
- Verificar que la Maps JavaScript API está habilitada en Google Cloud

### Los ads no se muestran
- Verificar `NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT`
- Los ads pueden tardar unos días en aparecer mientras Google revisa el sitio

## 📞 Soporte

¿Preguntas? Contacto: contacto@artesmarcialesuy.com

## 📝 Licencia

Este proyecto es privado y propietario.

---

**¡Listo para usar!** 🥋

La aplicación funciona de inmediato con datos de ejemplo. Para producción, configura Firebase y Google Maps.
