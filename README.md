# My Monorepo

A pnpm monorepo containing a React application that consumes a shared TypeScript library.

## Project Structure

```
my-monorepo/
├── packages/
│   ├── my-app/          # React application (Vite + TypeScript)
│   └── my-lib/          # Shared TypeScript library
├── package.json         # Workspace configuration
├── pnpm-workspace.yaml  # pnpm workspace definition
└── .github/
    └── copilot-instructions.md
```

## Prerequisites

- **Node.js** (version 18 or higher)
- **pnpm** (recommended package manager for this project)

Install pnpm globally if you don't have it:

```bash
npm install -g pnpm
```

## Quick Start

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd my-monorepo
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Build the shared library**

   ```bash
   pnpm run --filter my-lib build
   ```

4. **Start the React app**
   ```bash
   pnpm run --filter my-app dev
   ```

The app will be available at `http://localhost:5173`

## Development Workflow

### Building the Library

The library must be built before the app can consume it:

```bash
pnpm run --filter my-lib build
```

This generates:

- `dist/index.js` - CommonJS build
- `dist/index.d.ts` - TypeScript declarations

### Running the App

```bash
pnpm run --filter my-app dev    # Development server
pnpm run --filter my-app build  # Production build
```

### Installing New Dependencies

For the **app**:

```bash
pnpm add --filter my-app <package-name>
```

For the **library**:

```bash
pnpm add --filter my-lib <package-name>
```

For **workspace-wide** dev dependencies:

```bash
# From root directory
pnpm add -D <package-name>
```

## Package Details

### `@myorg/my-lib`

- **Location**: `packages/my-lib/`
- **Purpose**: Shared TypeScript utilities
- **Build**: `tsc` → `dist/`
- **Exports**: Functions and utilities for use across the monorepo

### `my-app`

- **Location**: `packages/my-app/`
- **Purpose**: React application
- **Framework**: Vite + React + TypeScript
- **Dependencies**: Consumes `@myorg/my-lib`

## Workspace Configuration

This project uses **pnpm workspaces**:

- Packages are automatically linked using `workspace:*` protocol
- Shared dependencies are hoisted to the root
- Cross-package imports use scoped names (`@myorg/my-lib`)

## Troubleshooting

### "Package not found" errors

If you see 404 errors for `@myorg/my-lib`:

1. Ensure you're using `"workspace:*"` in package.json dependencies
2. Run `pnpm install` from the root directory

### "Failed to resolve entry" errors

1. Build the library first: `pnpm run --filter my-lib build`
2. Check that `dist/` folder contains the built files

### Import errors in the app

1. Verify the library exports in `packages/my-lib/src/index.ts`
2. Rebuild the library after making changes
3. Restart the Vite dev server

## Commands Reference

```bash
# Root directory commands
pnpm install                         # Install all dependencies
pnpm run --filter my-lib build      # Build library
pnpm run --filter my-app dev        # Start development server
pnpm run --filter my-app build      # Build app for production
pnpm run --filter my-app preview    # Preview production build

# Build all packages
pnpm -r build                       # Build all packages recursively
```
