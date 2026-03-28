# 724 Baseball Training - Builder.io Integration

This project is a React-based web application refactored for **Builder.io** compatibility.

## Local Development

### Prerequisites
- **Node.js**: v18 or higher
- **npm**: v9 or higher

### Installation

Due to React 19 and Motion 12 being relatively new, some peer dependency conflicts may occur with older ecosystem libraries. Use the following command to install:

```bash
npm install --legacy-peer-deps
```

### Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

## Builder.io Integration

All components in `src/App.tsx` are registered with Builder.io. You can use them in the Builder editor by dragging and dropping:

- **Navbar**
- **Hero**
- **CultureSection**
- **ProgramsSection**
- **StaffSection**
- **ContactSection**
- **Footer**

Each component has configurable props for text, images, and links.
