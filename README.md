# 🌳 Interactive Organization Chart

A beautiful, modern, and interactive organization chart built with Next.js 15, React Flow, and Tailwind CSS. Features full CRUD operations, responsive design, and stunning visual effects.

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

## ✨ Features

- **Interactive Visualization**: Drag, zoom, and explore the organization structure
- **Full CRUD Operations**: Add, edit, delete, and manage employees
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **Modern UI**: Beautiful glassmorphism effects and smooth animations
- **Real-time Updates**: Instant visual feedback for all operations
- **Hierarchical Structure**: Multi-level organization support
- **Employee Details**: Comprehensive employee information display
- **Status Management**: Active/Inactive and Honorario status tracking

## 🚀 Live Demo

**[View Live Demo](https://v0-org-chart-with-crud.vercel.app/)**

## 📸 Screenshots

### Main Interface
![Organization Chart](./docs/screenshot-main.png)

### Employee Details
![Employee Details](./docs/screenshot-details.png)

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom animations
- **UI Components**: [Radix UI](https://www.radix-ui.com/)
- **Flow Diagrams**: [React Flow](https://reactflow.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: [Geist Font Family](https://vercel.com/font)
- **Analytics**: [Vercel Analytics](https://vercel.com/analytics)
- **Deployment**: [Vercel](https://vercel.com/)

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/tree-organization-chart.git
   cd tree-organization-chart
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/                   # Next.js App Router
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/           # React components
│   ├── ui/              # Base UI components
│   ├── employee-dialog.tsx
│   ├── employee-node.tsx
│   └── org-chart.tsx    # Main chart component
├── data/                # Data files
│   └── organization-data.json
├── lib/                 # Utility functions
│   ├── org-chart-utils.ts
│   └── utils.ts
├── types/               # TypeScript definitions
│   └── employee.ts
└── public/              # Static assets
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Vercel Analytics (optional)
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=your_analytics_id
```

### Customization

#### Adding New Employee Fields

1. Update the `Employee` interface in `types/employee.ts`
2. Modify the employee dialog form in `components/employee-dialog.tsx`
3. Update the employee node display in `components/employee-node.tsx`

#### Styling Customization

- Modify `app/globals.css` for global styles
- Update Tailwind classes in components for UI changes
- Customize the color scheme in `tailwind.config.js`

## 📊 Data Structure

The organization data follows this structure:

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

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with zero configuration

### Manual Build

```bash
pnpm build
pnpm start
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [React Flow](https://reactflow.dev/) for the flow diagram capabilities
- [Radix UI](https://www.radix-ui.com/) for accessible UI components
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Lucide](https://lucide.dev/) for beautiful icons

---

<div align="center">
  <p>Made with ❤️ by Brandon Valencia</p>
  <p>
    <a href="#top">⬆️ Back to Top</a>
  </p>
</div>
