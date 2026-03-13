# Example Project

This Angular application consumes components from the shared `example-library`.

## Usage
- Imports library components via TypeScript path mapping:
  ```typescript
  import { PersonCardComponent } from 'example-library';
  ```
- Example template usage:
  ```html
  <lib-person-card [name]="'John Doe'" ...></lib-person-card>
  ```

## Build & Serve
- Build: `npm run build:project` or `ng build example-project`
- Serve: `npm run start:project` or `ng serve example-project`

## Testing
- Run unit tests: `ng test example-project`
- Test files are colocated as `.spec.ts`.

## Principles
- Uses standalone Angular components (no NgModules).
- Strict TypeScript enforced via `tsconfig.json`.

## Key Files
- `src/app/app.component.ts`: Main app component, imports library components.
- `src/app/app.component.html`: Example usage of library component.

