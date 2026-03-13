# Example Library

This Angular library provides reusable standalone components for use in monorepo applications.

## Usage
- Exported components are available via `src/public-api.ts`.
- Consumed in apps using TypeScript path mapping:
  ```typescript
  import { PersonCardComponent } from 'example-library';
  ```
- Example template usage:
  ```html
  <lib-person-card [name]="'John Doe'" ...></lib-person-card>
  ```

## Build & Publish
- Build: `npm run build:library` or `ng build example-library`
- Watch: `npm run watch:library`
- Publish: After build, run:
  ```bash
  cd dist/example-library
  npm publish
  ```

## Testing
- Run unit tests: `ng test example-library`
- Test files are colocated as `.spec.ts`.

## Principles
- All components are standalone (no NgModules).
- Strict TypeScript enforced via `tsconfig.json`.
- Peer dependencies declared in `package.json`.

## Key Files
- `src/public-api.ts`: Library export surface.
- `src/lib/person-card/`: Example standalone component.

