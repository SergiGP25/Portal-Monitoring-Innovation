# Portal Monitoring Innovation

Sistema de monitoreo desarrollado en React + TypeScript + Vite.

# Arquitectura del Portal Monitoring Innovation

Estructura de carpetas con arquitectura limpia para el portal React.

## Estructura de Carpetas

```
src/
├── app/                    # Configuración de la aplicación
│   ├── router.tsx          # Rutas y navegación
│   └── index.tsx           # Exportaciones del módulo
│
├── components/             # Componentes reutilizables
│   ├── ui/                 # Elementos atómicos (Button, Input, Icon)
│   ├── forms/              # Formularios (AspiranteForm)
│   ├── tables/             # Tablas de datos (AspirantesTable)
│   └── layout/             # Layout (MainLayout, Header)
│
├── pages/                  # Páginas/Vistas
│   ├── WelcomePage.tsx     # Pantalla de bienvenida
│   └── MonitoringPage.tsx  # Vista principal de monitoreo
│
├── features/               # Módulos por funcionalidad (opcional)
│   └── .gitkeep
│
├── hooks/                  # Custom hooks
├── services/               # Lógica de negocio y API
├── store/                  # Estado global (Context, Zustand, etc.)
├── utils/                  # Utilidades
├── types/                  # Tipos TypeScript
├── constants/              # Constantes
├── styles/                 # Estilos globales
│   └── index.css
│
├── assets/                 # Recursos estáticos
│   ├── icons/              # Iconos (autobús, ubicación, persona, etc.)
│   └── images/             # Imágenes y logos
│
├── main.tsx                # Punto de entrada
└── vite-env.d.ts
```

## Convenciones

- **Importaciones**: Usar alias `@/` para rutas absolutas (ej: `@/components/ui`)
- **Componentes**: PascalCase, un componente por archivo
- **Estilos**: Variables CSS en `:root`, clases BEM para componentes
- **Tipos**: Centralizados en `src/types/`

## Flujo de Datos

1. **Pages** → Orquestan componentes y conectan con store/services
2. **Components** → Presentacionales, reciben props
3. **Services** → Llamadas API y lógica de negocio
4. **Store** → Estado global compartido

## API

El portal se conecta a la API en `https://gestion-de-entradas-api.onrender.com`.

Para usar una URL distinta, crea un archivo `.env` con:

```
VITE_API_URL=https://tu-api-url.com
```

## Inicio Rápido

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build de producción
- `npm run preview` - Vista previa del build

---