# Architecture — reusable, independent, no spaghetti

Every piece of functionality is a self-contained unit that can be reused, moved or deleted without touching unrelated code. If you find yourself copy-pasting logic, threading a prop through five layers, or writing a component that only works in one exact place, stop and restructure. These rules are as binding as the styling rules.

## Stack

| Concern | Choice | Rule |
|---|---|---|
| Language | TypeScript, `strict` | No `any`. If one is unavoidable, a comment says why. |
| UI | React, function components and hooks | No class components. |
| Build | Vite | |
| Styling | Tailwind CSS v4 + the project theme | No CSS-in-JS, no CSS modules, no inline hex. |
| Server state | TanStack Query | Never hand-roll `fetch` in a `useEffect`. |
| Client state | Zustand, small stores | One concern per store. Most state needs no store at all. |
| Routing | React Router | Shareable state lives in the URL. |
| HTTP | One client in `src/api/client.ts` | Axios or a `fetch` wrapper, but exactly one instance. |
| Lint | ESLint with `--max-warnings 0` | A warning fails the build. |

**No UI component libraries** (MUI, Chakra, Ant, Radix, Headless UI, shadcn copies, Framer Motion) unless the project's `DESIGN.md` records the decision and the reason. The shared components in this skill cover what a business app needs, and a second component system in the same app is exactly the inconsistency this skill exists to prevent. A headless library for one hard problem (a rich-text editor, a virtualised grid, a date picker) is acceptable when recorded, and is styled with the theme like everything else.

## Folder structure

```
src/
├── api/
│   └── client.ts            # the one HTTP client: base URL, auth header, error type
├── app/
│   ├── App.tsx              # providers (query client, toasts, router)
│   ├── AppShell.tsx         # sidebar + top bar + content pane
│   ├── Screen.tsx           # the page / fit-screen wrapper
│   ├── navigation.ts        # nav items and routes, defined once
│   └── routes.tsx
├── features/
│   └── <feature>/           # one folder per business area
│       ├── <Feature>Screen.tsx      # a screen: composes, does not fetch
│       ├── components/              # parts used only by this feature
│       ├── use<Feature>.ts          # TanStack Query hooks
│       ├── <feature>Api.ts          # API calls, typed
│       └── types.ts                 # domain types and API response types
├── shared/
│   ├── components/          # the shared UI kit (Button, Field, Select, DataTable…)
│   ├── hooks/               # reusable behaviour (useClientPagination, useUrlState…)
│   ├── theme/               # theme.css, components.css, tokens.ts
│   └── utils/               # pure functions (format, pagination, statusAppearance…)
└── stores/                  # Zustand stores, one concern each
```

**The placement rule:** used by two or more features → `shared/`. Used by one feature → stays in that feature's folder. **Never import from a sibling feature.** When feature B needs something from feature A, move it to `shared/` first.

## Dependencies point inward

```
Screen  →  hook (use<Feature>)  →  service (<feature>Api)  →  api/client
   ↓
shared/components  →  shared/theme, shared/utils
```

- **Components never call the network.** No `axios`, no `fetch` outside `src/api/` and the `*Api.ts` service files. Swapping an endpoint touches one file.
- **A service never imports a component or a hook.** It takes arguments and returns typed data.
- **Shared code never imports from `features/`.**
- **A component does not know its siblings.** Data flows down through props and up through callbacks; anything wider goes in a store, a context or the URL. Never reach into another component's internals.

## State — put each kind where it belongs

| Kind | Where | Why |
|---|---|---|
| Data from the server | TanStack Query hook | Caching, deduping, refetch and loading/error states for free |
| What the user is looking at: tab, filters, search text, page, selected item | The URL (`useSearchParams`) | Back returns to the same view, a link can be shared, refresh keeps it |
| Session-wide client state: the signed-in user, a preference | A small Zustand store | One store per concern; no god-store |
| Local UI state: an open menu, a draft value | `useState` in the component | The narrowest scope that works |

Rule of thumb: if the user would be annoyed to lose it when they press Back or refresh, it goes in the URL.

**Auth tokens are not stored in `localStorage`.** Keep the access token in memory and refresh through an httpOnly cookie, with one interceptor that queues concurrent refreshes.

## No spaghetti

| Rule | Why |
|---|---|
| **About 200 lines per component at most** | Past that, it is doing several jobs. Split into sub-components. |
| **One responsibility per file** | Do not fetch, transform, render *and* manage three modals in one file. |
| **No prop drilling past two levels** | Use a store, a context, the URL, or move the state closer to where it is used. |
| **No nested ternaries in JSX** | Compute a variable above the `return`, or extract a small render function. |
| **No business logic in JSX** | Compute in the component body or a hook. JSX only renders. |
| **Guard clauses before the happy path** | `if (isLoading) return <Skeleton…/>; if (error) return <ErrorState…/>; if (!rows.length) return <EmptyState…/>;` |
| **Named exports for shared code** | Grep-able and safe to refactor; no default-export renaming drift. |
| **Types at every boundary** | Every API response, every prop, every store has an explicit type in `types.ts` or next to the component. |
| **One source of truth per concept** | Status appearance, route names, role names, page size, API paths: defined once, imported everywhere. Never the same string literal in two files. |
| **Pure helpers are pure** | Formatting, mapping and validation live in `shared/utils/` as functions with no React, no network, no clock read hidden inside, so they can be tested and reused. |
| **Comment the why** | A header comment on every shared component says what it is for and when to use it. A line comment explains a decision, not what the code does. |

## Hooks pattern

```ts
// features/projects/useProjects.ts
export function useProjects(params: ProjectQuery) {
  return useQuery({
    queryKey: ["projects", params],
    queryFn: () => projectsApi.list(params),
    placeholderData: keepPreviousData,   // paging does not flash empty
  });
}
```

```ts
// features/projects/projectsApi.ts
export const projectsApi = {
  list: (q: ProjectQuery) =>
    request<Page<Project>>("/projects", { query: { ...q, limit: PAGE_SIZE } }),
};
```

The screen calls `useProjects`, never `projectsApi` and never `request`. A mutation hook invalidates the queries it affects in its `onSuccess`, so no screen has to remember to refetch.

A complete example feature (types, service, hooks, a fit screen with a paged table and every state) is in [../templates/examples/feature-projects/](../templates/examples/feature-projects/).

## Before you add a file

1. Does it already exist under a different name? Search `shared/` for the concept, not the name.
2. Is it shared (two or more features) or feature-local?
3. Is it a component, a hook, a service, a type or a pure helper? Each has its folder.
4. Can someone delete this feature folder without breaking anything else?
