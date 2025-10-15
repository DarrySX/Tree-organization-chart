# 🌳 Organigrama Interactivo

Un hermoso, moderno e interactivo organigrama construido con Next.js 15, React Flow y Tailwind CSS. Incluye operaciones CRUD completas, diseño responsive y efectos visuales impresionantes.

[![Desplegado en Vercel](https://img.shields.io/badge/Desplegado%20en-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

## ✨ Características

- **Visualización Interactiva**: Arrastra, zoom y explora la estructura organizacional
- **Operaciones CRUD Completas**: Agregar, editar, eliminar y gestionar empleados
- **Diseño Responsive**: Funciona perfectamente en escritorio, tablet y móvil
- **Interfaz Moderna**: Hermosos efectos glassmorphism y animaciones suaves
- **Actualizaciones en Tiempo Real**: Retroalimentación visual instantánea para todas las operaciones
- **Estructura Jerárquica**: Soporte para organizaciones multi-nivel
- **Detalles de Empleados**: Visualización completa de información de empleados
- **Gestión de Estados**: Seguimiento de estados Activo/Inactivo y Honorario

## 🚀 Demo en Vivo

**[Ver Demo en Vivo](https://v0-org-chart-with-crud.vercel.app/)**

## 🛠️ Stack Tecnológico

- **Framework**: [Next.js 15](https://nextjs.org/) con App Router
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/) con animaciones personalizadas
- **Componentes UI**: [Radix UI](https://www.radix-ui.com/)
- **Diagramas de Flujo**: [React Flow](https://reactflow.dev/)
- **Iconos**: [Lucide React](https://lucide.dev/)
- **Fuentes**: [Geist Font Family](https://vercel.com/font)
- **Analytics**: [Vercel Analytics](https://vercel.com/analytics)
- **Despliegue**: [Vercel](https://vercel.com/)

## 🏃‍♂️ Inicio Rápido

### Prerrequisitos

- Node.js 18+ 
- npm, yarn, o pnpm

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tuusuario/organigrama-interactivo.git
   cd organigrama-interactivo
   ```

2. **Instalar dependencias**
   ```bash
   pnpm install
   # o
   npm install
   # o
   yarn install
   ```

3. **Ejecutar el servidor de desarrollo**
   ```bash
   pnpm dev
   # o
   npm run dev
   # o
   yarn dev
   ```

4. **Abrir tu navegador**
   Navega a [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

```
├── app/                   # Next.js App Router
│   ├── globals.css       # Estilos globales
│   ├── layout.tsx        # Layout principal
│   └── page.tsx          # Página de inicio
├── components/           # Componentes React
│   ├── ui/              # Componentes UI base
│   ├── employee-dialog.tsx
│   ├── employee-node.tsx
│   └── org-chart.tsx    # Componente principal del organigrama
├── data/                # Archivos de datos
│   └── organization-data.json
├── lib/                 # Funciones utilitarias
│   ├── org-chart-utils.ts
│   └── utils.ts
├── types/               # Definiciones TypeScript
│   └── employee.ts
└── public/              # Recursos estáticos
```

## 🔧 Configuración

### Variables de Entorno

Crea un archivo `.env.local` en el directorio raíz:

```env
# Vercel Analytics (opcional)
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=tu_id_de_analytics
```

### Personalización

#### Agregar Nuevos Campos de Empleado

1. Actualiza la interfaz `Employee` en `types/employee.ts`
2. Modifica el formulario del diálogo en `components/employee-dialog.tsx`
3. Actualiza la visualización del nodo en `components/employee-node.tsx`

## 📊 Estructura de Datos

Los datos de la organización siguen esta estructura:

```typescript
interface Employee {
  id: number
  name: string
  last_name: string
  position_first_line: string
  position_second_line: string
  position_tooltip: string
  division: string
  division_tooltip: string
  department: string
  department_tooltip: string
  image: string
  isHonorario: boolean
  isActive: boolean
  hasChild: boolean
  children: Employee[]
}
```

## 🚀 Despliegue

### Vercel (Recomendado)

1. Sube tu código a GitHub
2. Conecta tu repositorio a Vercel
3. Despliega automáticamente con configuración cero

### Build Manual

```bash
pnpm build
pnpm start
```

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Por favor, siéntete libre de enviar un Pull Request.

1. Haz fork del repositorio
2. Crea tu rama de característica (`git checkout -b feature/CaracteristicaAsombrosa`)
3. Confirma tus cambios (`git commit -m 'Agregar alguna CaracteristicaAsombrosa'`)
4. Empuja a la rama (`git push origin feature/CaracteristicaAsombrosa`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ve el archivo [LICENSE](LICENSE) para detalles.

## 🙏 Agradecimientos

- [Next.js](https://nextjs.org/) por el framework increíble
- [React Flow](https://reactflow.dev/) por las capacidades de diagrama de flujo
- [Radix UI](https://www.radix-ui.com/) por los componentes UI accesibles
- [Tailwind CSS](https://tailwindcss.com/) por el estilo utility-first
- [Lucide](https://lucide.dev/) por los iconos hermosos

---

<div align="center">
  <p>Hecho con ❤️ por [Tu Nombre]</p>
  <p>
    <a href="#top">⬆️ Volver Arriba</a>
  </p>
</div>
