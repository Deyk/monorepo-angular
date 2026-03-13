# Monorepo Angular

This monorepo contains multiple Angular projects and a shared library, designed for scalable development and easy integration.

## Structure

- `projects/example-library`: Angular library with standalone components (e.g., `PersonCardComponent`).
- `projects/example-project`: Angular application consuming the library.
- `projects/example-project-2`: Another Angular application consuming the library.

## Usage of Inner Projects

### example-library
- Contains reusable standalone Angular components.
- Components are exported via `src/public-api.ts`.
- Built artifacts are output to `dist/example-library`.
- Consumed by applications via TypeScript path mapping (`example-library`).

### example-project & example-project-2
- Both are Angular applications.
- Import and use components from `example-library`.
- Example usage in app:
  ```typescript
  import { PersonCardComponent } from 'example-library';
  ```
- Example template:
  ```html
  <lib-person-card [name]="'John Doe'" ...></lib-person-card>
  ```

## NPM Commands

- `npm run build:library`: Build the library.
- `npm run build:project`: Build example-project.
- `npm run build:project-2`: Build example-project-2.
- `npm run start:project`: Serve example-project locally.
- `npm run start:project-2`: Serve example-project-2 locally.
- `npm run watch:library`: Watch and rebuild the library on changes.
- `npm run test`: Run tests for library and both apps.

## Developer Principles

- **Standalone Components:** All Angular components are standalone; no NgModules are used.
- **Strict TypeScript:** Enforced via `tsconfig.json` for reliability and maintainability.
- **Path Mapping:** Library is referenced as `example-library` in app imports, mapped to `dist/example-library`.
- **Testing:** Uses Karma/Jasmine; test files are colocated as `.spec.ts`.
- **Build Artifacts:** Library and apps output to their respective `dist/` directories.
- **Publishing Library:** After building, publish from `dist/example-library` using `npm publish`.

## Key Files

- `angular.json`: Project configuration, build/test targets.
- `package.json`: NPM scripts and dependencies.
- `projects/example-library/src/public-api.ts`: Library export surface.
- `projects/example-library/src/lib/person-card/`: Example standalone component.
- `projects/example-project/src/app/app.component.ts`: Consumes library component.

---
For more details, see each project's README and the `AGENTS.md` for AI agent guidance.

