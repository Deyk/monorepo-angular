# AGENTS.md

## Monorepo Angular: AI Agent Guidance

### Big Picture Architecture
- **Monorepo Structure:** Contains multiple Angular projects and a shared library:
  - `projects/example-library`: Angular library (standalone components, e.g., `PersonCardComponent`).
  - `projects/example-project`, `projects/example-project-2`: Angular applications consuming the library.
- **Library Integration:** Applications import components from `example-library` via TypeScript path mapping (`tsconfig.json`). Example:
  ```typescript
  import { PersonCardComponent } from 'example-library';
  ```
- **Standalone Components:** Both library and apps use Angular standalone components (no NgModules).

### Developer Workflows
- **Build All:**
  - Library: `npm run build:library` or `ng build example-library`
  - Apps: `npm run build:project`, `npm run build:project-2`
- **Serve Apps:**
  - `npm run start:project` (example-project)
  - `npm run start:project-2` (example-project-2)
- **Watch Library:**
  - `npm run watch:library` (auto-rebuild on changes)
- **Test All:**
  - `npm run test` (runs tests for library and both apps)
- **Publish Library:**
  - Build, then `cd dist/example-library && npm publish`

### Project-Specific Conventions
- **Path Mapping:** Library is referenced as `example-library` in app imports, mapped to `dist/example-library`.
- **Strict TypeScript:** Enforced via `tsconfig.json` (`strict`, `noImplicitOverride`, etc.).
- **Component Usage:** Library exposes components via `src/public-api.ts`.
- **No NgModules:** All components are standalone; use `imports: [...]` in `@Component`.
- **Testing:** Uses Karma/Jasmine; test files are colocated as `.spec.ts`.

### Integration Points & Patterns
- **Library Consumption:**
  - Apps import and use library components directly in their templates.
  - Example: `<lib-person-card [name]="'John Doe'" ...></lib-person-card>`
- **Build Artifacts:**
  - Library build outputs to `dist/example-library`.
  - Apps build to `dist/example-project` and `dist/example-project-2`.
- **Peer Dependencies:** Library declares Angular peer dependencies; consumers must match versions.

### Key Files & Directories
- `angular.json`: Project configuration, build/test targets.
- `package.json`: Scripts for build, serve, test, publish.
- `projects/example-library/src/public-api.ts`: Library export surface.
- `projects/example-library/src/lib/person-card/`: Example standalone component.
- `projects/example-project/src/app/app.component.ts`: Consumes library component.

### Example Patterns
- **Standalone Component Declaration:**
  ```typescript
  @Component({
    selector: 'lib-person-card',
    standalone: true,
    imports: [CommonModule],
    ...
  })
  export class PersonCardComponent { ... }
  ```
- **App Consuming Library Component:**
  ```typescript
  @Component({
    selector: 'app-root',
    standalone: true,
    imports: [PersonCardComponent],
    ...
  })
  export class AppComponent { ... }
  ```

---
For more, see `projects/example-library/README.md` and `angular.json` for build/test details.

