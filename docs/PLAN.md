# Raven - Study App Plan

> A study application for active recall and spaced repetition (future).

## Project Overview

**Goal:** Build a CRUD application for saving and organizing study concepts/terminologies.

**Tech Stack:**

- **Frontend:** Vue 3 + TypeScript + Vite
- **State Management:** Pinia
- **Routing:** Vue Router / Ionic Router
- **Styling:** Tailwind CSS v4
- **UI Components:** Ionic Vue
- **Native Runtime:** Capacitor (iOS/Android)
- **Backend:** Express (future)
- **Current:** Mock data for development

---

## Data Models

### Concept

```typescript
interface Concept {
  id: string
  term: string
  definition: string
  examples: string[]
  notes: string
  tags: string[]
  deckId: string
  createdAt: Date
  updatedAt: Date
}
```

### Deck

```typescript
interface Deck {
  id: string
  name: string
  description: string
  color?: string
  createdAt: Date
}
```

---

## Project Structure

```
src/
├── assets/
│   └── main.css              # Tailwind imports
├── components/
│   ├── concepts/
│   │   ├── ConceptCard.vue
│   │   ├── ConceptForm.vue
│   │   └── ConceptList.vue
│   ├── decks/
│   │   ├── DeckCard.vue
│   │   ├── DeckForm.vue
│   │   └── DeckList.vue
│   └── ui/
│       ├── BaseButton.vue
│       ├── BaseInput.vue
│       ├── BaseModal.vue
│       └── TagInput.vue
├── composables/
│   ├── useConcepts.ts        # CRUD logic for concepts
│   ├── useDecks.ts           # CRUD logic for decks
│   └── useSearch.ts          # Filtering/search logic
├── stores/
│   ├── conceptStore.ts       # Pinia store for concepts
│   └── deckStore.ts          # Pinia store for decks
├── mock/
│   └── data.ts               # Mock data for development
├── services/
│   └── api.ts                # API layer (mock → real backend)
├── router/
│   └── index.ts
├── views/
│   ├── HomeView.vue          # Dashboard/deck overview
│   ├── DeckView.vue          # Single deck with concepts
│   └── ConceptView.vue       # Single concept detail
├── types/
│   └── index.ts              # TypeScript interfaces
├── App.vue
└── main.ts
```

---

## Architecture Layers

| Layer              | Responsibility                                |
| ------------------ | --------------------------------------------- |
| **Views**          | Page-level components, routing targets        |
| **Components**     | Reusable UI pieces                            |
| **Composables**    | Reusable logic (CRUD operations, search)      |
| **Stores (Pinia)** | Global state, single source of truth          |
| **Services**       | API communication (mock → real backend later) |

---

## Routes

| Path                           | View        | Description                 |
| ------------------------------ | ----------- | --------------------------- |
| `/`                            | HomeView    | Dashboard showing all decks |
| `/deck/:id`                    | DeckView    | Concepts within a deck      |
| `/deck/:id/concept/:conceptId` | ConceptView | Full concept detail         |

---

## Implementation Phases

### Phase 1: Setup & Foundation

- [x] Initialize Vue 3 + Vite + TypeScript
- [x] Install Pinia, Vue Router, Tailwind v4
- [ ] Install Ionic Vue + Capacitor
- [ ] Configure Ionic in main.ts
- [ ] Initialize Capacitor (`npx cap init`)
- [ ] Create type definitions (`src/types/index.ts`)
- [ ] Set up mock data (`src/mock/data.ts`)
- [ ] Configure router with Ionic Router
- [ ] Create base UI components

### Phase 2: Deck CRUD

- [ ] Create `deckStore.ts`
- [ ] Create `useDecks.ts` composable
- [ ] Build `DeckCard.vue`
- [ ] Build `DeckList.vue`
- [ ] Build `DeckForm.vue` (create/edit modal)
- [ ] Implement HomeView with deck grid
- [ ] Add create, edit, delete functionality

### Phase 3: Concept CRUD

- [ ] Create `conceptStore.ts`
- [ ] Create `useConcepts.ts` composable
- [ ] Build `ConceptCard.vue`
- [ ] Build `ConceptList.vue`
- [ ] Build `ConceptForm.vue` (create/edit)
- [ ] Build `TagInput.vue` component
- [ ] Implement DeckView showing concepts
- [ ] Add create, edit, delete functionality

### Phase 4: Search & Polish

- [ ] Create `useSearch.ts` composable
- [ ] Add search bar to views
- [ ] Filter by tags
- [ ] UI refinements
- [ ] Error handling
- [ ] Loading states

### Phase 5: Backend Integration (Future)

- [ ] Set up Express server
- [ ] Create API endpoints
- [ ] Connect frontend to real API
- [ ] Add authentication (optional)

### Phase 6: Spaced Repetition (Future)

- [ ] Add review scheduling fields to Concept
- [ ] Implement SM-2 or similar algorithm
- [ ] Create review/quiz view
- [ ] Track progress statistics

---

## Progress Log

| Date       | Phase    | Notes                        |
| ---------- | -------- | ---------------------------- |
| 2026-02-02 | Planning | Initial architecture defined |

---

## Notes & Decisions

- Using Composition API with `<script setup>` syntax
- Stores hold the data, composables provide CRUD methods
- Mock data simulates API delay for realistic UX
- Decks are the primary organizational unit (like Anki)

---

## Resources

- [Vue 3 Docs](https://vuejs.org/)
- [Pinia Docs](https://pinia.vuejs.org/)
- [Vue Router Docs](https://router.vuejs.org/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [Ionic Vue Docs](https://ionicframework.com/docs/vue/overview)
- [Capacitor Docs](https://capacitorjs.com/docs)
