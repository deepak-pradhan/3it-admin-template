# CLAUDE.md

Guidance for Claude Code when working with this admin template.

## Overview

3IT Services Admin Template - a standardized SvelteKit admin dashboard for all 3IT projects.

## Commands

```bash
# Development
npm run dev

# Build
npm run build

# Type checking
npm run check

# Lint/Format
npm run lint
npm run format
```

## Architecture

**Component-based structure:**
```
Routes (pages) → Components (reusable UI) → Stores (state) → API (backend)
```

**Key patterns:**
- Svelte 5 runes: `$state`, `$derived`, `$props`
- Snippets for slot-like patterns
- TypeScript interfaces for all data
- Glassmorphism styling with `.glass-card`

## Adding Features

### New Page
1. Create `src/routes/newpage/+page.svelte`
2. Add nav item in `src/routes/+layout.svelte`

### New Component
1. Create `src/lib/components/NewComponent.svelte`
2. Export from `src/lib/components/index.ts`
3. Use in pages: `import { NewComponent } from '$lib/components'`

### New API Integration
```typescript
// In your page or store
async function fetchData() {
  const response = await fetch('/api/v1/endpoint');
  return response.json();
}
```

## Code Style

- TypeScript with strict mode
- Svelte 5 runes syntax (not legacy `$:`)
- Tailwind utility classes
- Interface-first data modeling

## Component Patterns

### State with $state
```svelte
<script lang="ts">
  let count = $state(0);
  let items = $state<Item[]>([]);
</script>
```

### Props with $props
```svelte
<script lang="ts">
  interface Props {
    title: string;
    items: Item[];
  }
  let { title, items }: Props = $props();
</script>
```

### Snippets (replacing slots)
```svelte
<!-- Parent -->
<Child>
  {#snippet mySnippet(data)}
    <p>{data.name}</p>
  {/snippet}
</Child>

<!-- Child -->
<script lang="ts">
  import type { Snippet } from 'svelte';
  interface Props {
    mySnippet?: Snippet<[{ name: string }]>;
  }
  let { mySnippet }: Props = $props();
</script>

{#if mySnippet}
  {@render mySnippet({ name: 'test' })}
{/if}
```

## Styling

- Use `.glass-card` for card containers
- Use `.btn`, `.btn-primary`, `.btn-secondary` for buttons
- Theme colors defined in `src/app.css` `@theme` block
- Prefer Tailwind utilities over custom CSS

## Testing

- Use Playwright for E2E tests
- Add test files as `*.test.ts`
