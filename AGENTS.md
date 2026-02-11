# AGENTS.md - Development Guidelines

This document outlines the development guidelines, commands, and conventions for this **Bun + React + Tailwind + shadcn/ui** repository.
All AI agents and developers should adhere to these instructions.

## 1. Environment & Commands

This project uses the **Bun** runtime exclusively. Do not use Node.js, npm, yarn, or pnpm commands.

### Build & Run
- **Development Server:**
  ```bash
  bun run dev
  # Runs: bun --hot src/index.ts
  ```
- **Production Build:**
  ```bash
  bun run build
  # Runs: bun run build.ts
  ```
- **Start Production Server:**
  ```bash
  bun start
  # Runs: NODE_ENV=production bun src/index.ts
  ```

### Testing
Use the built-in `bun test` runner. Do not use Jest or Vitest.

- **Run All Tests:**
  ```bash
  bun test
  ```
- **Run a Single Test File:**
  ```bash
  bun test path/to/file.test.ts
  ```
- **Run Tests Matching a Pattern:**
  ```bash
  bun test -t "pattern"
  ```
- **Watch Mode:**
  ```bash
  bun test --watch
  ```

### Package Management
- **Install Dependencies:**
  ```bash
  bun install
  ```
- **Add Dependency:**
  ```bash
  bun add <package-name>
  ```
- **Add Dev Dependency:**
  ```bash
  bun add -d <package-name>
  ```
- **Run Scripts:**
  ```bash
  bun run <script-name>
  ```

## 2. Project Structure & Architecture

### Core Directories
- `src/`: Source code.
  - `components/`: React components.
    - `ui/`: Reusable primitives (shadcn/ui).
  - `hooks/`: Custom React hooks.
  - `lib/`: Utility functions (e.g., `utils.ts`).
  - `styles/`: Global styles if any.
- `rules/`: Custom rule definitions.

### Frameworks & Libraries
- **Runtime:** Bun (v1.3.5+)
- **Frontend:** React 19
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui (Radix UI primitives)
- **Validation:** Zod
- **Forms:** React Hook Form

## 3. Code Style & Conventions

### TypeScript Configuration
- **Strict Mode:** Enabled (`"strict": true` in `tsconfig.json`).
- **No Implicit Any:** Ensure all variables and parameters have explicit or inferred types.
- **Path Aliases:** Use `@/` to import from `src/`.
  - **Correct:** `import { Button } from "@/components/ui/button"`
  - **Incorrect:** `import { Button } from "../../components/ui/button"`

### Naming Conventions
- **React Components:** PascalCase (e.g., `MyComponent.tsx`, `UserProfile.tsx`).
- **Functions & Variables:** camelCase (e.g., `fetchUserData`, `isLoading`).
- **Constants:** UPPER_SNAKE_CASE (e.g., `MAX_RETRIES`, `API_ENDPOINT`).
- **Interfaces/Types:** PascalCase (e.g., `User`, `ApiResponse`).
  - Do not prefix with `I` (e.g., use `Props` not `IProps`).
- **Filenames:**
  - Components: PascalCase matching the component name.
  - Utilities/Hooks: camelCase (e.g., `useAuth.ts`, `apiClient.ts`).

### Component Structure
- Use functional components with hooks.
- Prefer named exports for components to ensure consistent naming on import.
  ```tsx
  export function MyComponent() { ... }
  ```
- Use `type` or `interface` for props definition.
  ```tsx
  interface MyComponentProps {
    title: string;
    isActive?: boolean;
  }
  ```

### Styling (Tailwind CSS)
- Use the `cn()` utility for conditional class merging (from `clsx` and `tailwind-merge`).
- Group related utility classes logically.
- Avoid inline styles; use Tailwind utility classes.
- Example:
  ```tsx
  import { cn } from "@/lib/utils";

  export function Card({ className, ...props }: CardProps) {
    return <div className={cn("rounded-xl border bg-card text-card-foreground shadow", className)} {...props} />;
  }
  ```

### Imports
- Group imports:
  1. External libraries (React, etc.)
  2. Internal absolute imports (`@/...`)
  3. Relative imports (`./...`)
  4. Styles (`./index.css`)

## 4. Specific Rules (Bun & Cursor)

### From `rules/use-bun-instead-of-node-vite-npm-pnpm.mdc`
- **Runtime APIs:**
  - Use `Bun.serve()` instead of Express/Fastify for backend logic.
  - Use `Bun.file()` for file I/O instead of `fs`.
  - Use `Bun.env` for environment variables (automatic loading of `.env`).
  - Use `bun:sqlite` for SQLite instead of `better-sqlite3`.
  - Use `Bun.sleep()` for delays.

- **Frontend Integration:**
  - The project uses Bun's HTML import feature (`import index from "./index.html"`).
  - Do not introduce Vite unless requested.
  - `bun --hot` handles HMR (Hot Module Replacement).

- **Testing:**
  - Import test utilities from `bun:test`.
  - Pattern:
    ```typescript
    import { describe, test, expect } from "bun:test";

    describe("Math operations", () => {
      test("adds two numbers", () => {
        expect(1 + 1).toBe(2);
      });
    });
    ```

## 5. Error Handling

- **Async/Await:** Use `try/catch` blocks for all async operations that might fail (API calls, file I/O).
- **Zod Validation:** Use Zod for runtime schema validation, especially for API responses and form inputs.
- **UI Feedback:** Provide visual feedback for errors (e.g., using `sonner` toast notifications or error boundaries).

## 6. Git & Version Control

- **Commit Messages:** Use clear, imperative mood messages (e.g., "Add user profile component", "Fix login bug").
- **Branching:** Create feature branches for new development.

## 7. Documentation

- Update `README.md` if build steps or requirements change.
- Keep `AGENTS.md` updated with any new conventions or tools adopted.
