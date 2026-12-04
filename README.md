# SE Personal Website

Personal website for Amzekhan Ilyas.
This project is coursework for Software Engineering (SE).

## Stack

| Technology              | Use                         |
| ----------------------- | --------------------------- |
| Next.js 16 and React 19 | Routes and page components  |
| TypeScript 5            | Static types                |
| Tailwind CSS 4          | Styles and color themes     |
| Radix UI                | Accessible UI controls      |
| Motion                  | Animations and dock effects |
| next-themes             | Light and dark themes       |

The site uses static export. It does not require a backend.

## Structure

The application is in `frontend/`.
The code uses Feature-Sliced Design (FSD).

```text
frontend/
  app/                  Next.js route files
  public/               Images and certificates
  scripts/              Architecture check
  src/
    _app/               Providers, metadata and global styles
    _pages/             Page composition
    widgets/            Page sections and navigation
    features/           Theme switch
    entities/           Profile, projects and achievements
    shared/             UI controls, icons and animations
```

The `_app` and `_pages` names prevent conflicts with Next.js route folders.
See the [FSD guide for Next.js](https://fsd.how/docs/guides/tech/with-nextjs/).

Import another slice through its `index.ts` file.
Use relative imports within a slice.
Keep dependencies on lower layers.

## Run

Use Node.js 22 or later and pnpm.

```bash
cd frontend
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

## Check and build

Run these commands from `frontend/`.

```bash
pnpm check
pnpm build
```

The checks cover lint rules, types and FSD imports.
The build writes the static site to `frontend/out/`.
Use `frontend/` as the project directory on your hosting service.

## Edit content

- Edit personal details in `frontend/src/entities/profile/model/profile.ts`.
- Edit projects in `frontend/src/entities/project/model/projects.ts`.
- Edit achievements in `frontend/src/entities/achievement/model/achievements.ts`.
- Put images and certificates in `frontend/public/`.

## Credits

Based on [BEknUur/portfolio](https://github.com/BEknUur/portfolio).
The original [MIT license](LICENSE) is retained.
