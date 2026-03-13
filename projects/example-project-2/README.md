# Example Project 2

This Angular application consumes components from the shared `example-library`.

## Usage
- Imports library components via TypeScript path mapping:
  ```typescript
  import { PersonCardComponent } from 'example-library';
  ```
- Example template usage:
  ```html
  <lib-person-card [name]="'New User'" ...></lib-person-card>
  ```

## Build & Serve
- Build: `npm run build:project-2` or `ng build example-project-2`
- Serve: `npm run start:project-2` or `ng serve example-project-2`

## Testing
- Run unit tests: `ng test example-project-2`
- Test files are colocated as `.spec.ts`.

## Principles
- Uses standalone Angular components (no NgModules).
- Strict TypeScript enforced via `tsconfig.json`.

## Key Files
- `src/app/app.component.ts`: Main app component, imports library components.
- `src/app/app.component.html`: Example usage of library component.

