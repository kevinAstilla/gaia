# Building a Hybrid Web & Mobile App with Vue 3, Ionic, and Tailwind CSS

_A complete guide to setting up a modern Vue application that runs on web, iOS, and Android._

---

## Introduction

So you want to build an app that works on both desktop and mobile — and can be published to the App Store and Google Play? You've come to the right place.

In this guide, we'll set up a Vue 3 application using the modern toolchain: Vite for blazing-fast development, TypeScript for type safety, Pinia for state management, Tailwind CSS for styling, and **Ionic + Capacitor** for native mobile builds.

The magic here is **Capacitor** — it wraps your web app in a native container, giving you access to device APIs (camera, notifications, filesystem) while keeping a single codebase.

---

## What We're Building

Our tech stack:

| Tool                | Purpose                                 |
| ------------------- | --------------------------------------- |
| **Vue 3**           | Frontend framework with Composition API |
| **Vite**            | Build tool and dev server               |
| **TypeScript**      | Type safety                             |
| **Pinia**           | State management                        |
| **Vue Router**      | Client-side routing                     |
| **Tailwind CSS v4** | Utility-first styling                   |
| **Ionic**           | Mobile-optimized UI components          |
| **Capacitor**       | Native runtime for iOS/Android          |

---

## Part 1: Scaffolding the Project

### Step 1: Create the Vue Project

Open your terminal and run:

```bash
npm create vue@latest
```

You'll be prompted with options. Here's what to select:

```
✔ Project name: my-app
✔ Add TypeScript? Yes
✔ Add JSX Support? No
✔ Add Vue Router for Single Page Application development? Yes
✔ Add Pinia for state management? Yes
✔ Add Vitest for Unit Testing? Yes (optional)
✔ Add an End-to-End Testing Solution? No
✔ Add ESLint for code quality? Yes
✔ Add Prettier for code formatting? Yes
```

### Step 2: Navigate and Install

```bash
cd my-app
npm install
```

### Step 3: Run the Dev Server

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser. You should see the Vue welcome page.

Congratulations — you have a working Vue 3 app with TypeScript, Pinia, and Vue Router already configured.

---

## Part 2: Setting Up Tailwind CSS v4

Tailwind CSS v4 introduced a simpler setup process. No more config files cluttering your project root.

### Step 1: Install the Vite Plugin

```bash
npm install -D @tailwindcss/vite
```

### Step 2: Configure Vite

Open `vite.config.ts` and add the Tailwind plugin:

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
})
```

### Step 3: Import Tailwind in Your CSS

Open `src/assets/main.css` and replace its contents with:

```css
@import 'tailwindcss';
```

That's it. No `@tailwind base`, no `@tailwind components`, no `@tailwind utilities`. Tailwind v4 handles it all with a single import.

### Step 4: Verify the CSS Import

Check `src/main.ts` to ensure your CSS file is imported:

```typescript
import './assets/main.css'
```

### Step 5: Test Tailwind

Open `src/App.vue` and add a test element:

```vue
<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <h1 class="text-4xl font-bold text-blue-600">Hello, Tailwind!</h1>
  </div>
</template>
```

Run `npm run dev` and you should see a centered blue heading on a gray background.

---

## Part 3: Project Structure

Now let's organize our project for scalability. Create the following folder structure inside `src/`:

```
src/
├── assets/
│   └── main.css
├── components/
│   └── ui/           # Reusable UI components
├── composables/      # Reusable logic (Vue composables)
├── stores/           # Pinia stores
├── services/         # API calls and external services
├── types/            # TypeScript interfaces
├── views/            # Page-level components
├── router/
│   └── index.ts
├── App.vue
└── main.ts
```

Create the folders:

```bash
mkdir -p src/components/ui src/composables src/services src/types
```

### Why This Structure?

- **components/ui/** — Small, reusable pieces like buttons, modals, inputs
- **composables/** — Shared logic using Vue's Composition API
- **stores/** — Global state with Pinia
- **services/** — API communication layer
- **types/** — TypeScript interfaces and types
- **views/** — Full page components that map to routes

---

## Part 4: Making It Mobile-Friendly

A "hybrid" app doesn't need native code. With the right CSS approach, your web app will look and feel great on any device.

### Responsive Design with Tailwind

Tailwind's responsive prefixes make mobile-first design effortless:

```html
<!-- Mobile: single column, Desktop: two columns -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
  <div>Column 1</div>
  <div>Column 2</div>
</div>
```

The breakpoints:

| Prefix | Min Width | Typical Device |
| ------ | --------- | -------------- |
| `sm:`  | 640px     | Large phones   |
| `md:`  | 768px     | Tablets        |
| `lg:`  | 1024px    | Laptops        |
| `xl:`  | 1280px    | Desktops       |
| `2xl:` | 1536px    | Large screens  |

### Mobile-First Approach

Always write styles for mobile first, then add larger screen overrides:

```html
<!-- Bad: Desktop first -->
<div class="text-2xl sm:text-base">...</div>

<!-- Good: Mobile first -->
<div class="text-base md:text-2xl">...</div>
```

### Viewport Meta Tag

Check your `index.html` — Vite should have included this already:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

This ensures mobile browsers render at the correct scale.

### Touch-Friendly Sizing

Make interactive elements large enough for fingers:

```html
<!-- Minimum 44x44px touch target -->
<button class="min-h-[44px] min-w-[44px] px-4 py-2">Tap Me</button>
```

---

## Part 5: Setting Up PWA (Optional)

Want users to "install" your app on their home screen? Add PWA support.

### Step 1: Install the Plugin

```bash
npm install -D vite-plugin-pwa
```

### Step 2: Configure Vite

Update `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'My App',
        short_name: 'MyApp',
        description: 'A hybrid web and mobile application',
        theme_color: '#3b82f6',
        background_color: '#f3f4f6',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
})
```

### Step 3: Add Icons

Place your app icons in the `public/` folder:

- `public/pwa-192x192.png`
- `public/pwa-512x512.png`

Now when users visit your deployed app on mobile, they'll get an "Add to Home Screen" prompt.

---

## Part 6: Adding Ionic + Capacitor for Native Apps

This is where we level up from "mobile-friendly website" to "actual native app."

### Understanding the Stack

- **Ionic Framework** — Provides mobile-optimized UI components (buttons, cards, navigation) that look native on iOS and Android
- **Capacitor** — Bridges your web app to native device APIs and packages it as a real app

You can use Ionic components (recommended for mobile UX) or stick with Tailwind (we'll do both).

### Step 1: Install Ionic and Capacitor

```bash
npm install @ionic/vue @ionic/vue-router
npm install @capacitor/core @capacitor/cli
```

### Step 2: Initialize Capacitor

```bash
npx cap init
```

You'll be prompted:

```
? What is the name of your app? My App
? What is the Package ID for your app? com.example.myapp
```

The Package ID follows reverse-domain notation (e.g., `com.yourcompany.appname`).

This creates a `capacitor.config.ts` file:

```typescript
import type { CapacitorConfig } from '@capacitor/core'

const config: CapacitorConfig = {
  appId: 'com.example.myapp',
  appName: 'My App',
  webDir: 'dist', // Vite's output directory
}

export default config
```

### Step 3: Configure Ionic in Your App

Update `src/main.ts`:

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { IonicVue } from '@ionic/vue'

import App from './App.vue'
import router from './router'

/* Ionic CSS */
import '@ionic/vue/css/core.css'
import '@ionic/vue/css/normalize.css'
import '@ionic/vue/css/structure.css'
import '@ionic/vue/css/typography.css'

/* Your CSS (Tailwind) */
import './assets/main.css'

const app = createApp(App).use(createPinia()).use(IonicVue).use(router)

router.isReady().then(() => {
  app.mount('#app')
})
```

### Step 4: Update Your Router

Ionic requires `IonRouterOutlet` instead of Vue's `RouterView`. Update `src/router/index.ts`:

```typescript
import { createRouter, createWebHistory } from '@ionic/vue-router'
import { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory('localhost:5173',
  routes,
})

export default router
```

### Step 5: Update App.vue

```vue
<template>
  <ion-app>
    <ion-router-outlet />
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet } from '@ionic/vue'
</script>
```

### Step 6: Create a Mobile-Ready View

Here's an example using Ionic components with Tailwind:

```vue
<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>My App</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <!-- Ionic components -->
      <ion-card>
        <ion-card-header>
          <ion-card-title>Welcome</ion-card-title>
        </ion-card-header>
        <ion-card-content> This app runs on web, iOS, and Android! </ion-card-content>
      </ion-card>

      <!-- Tailwind still works! -->
      <div class="mt-4 p-4 bg-blue-100 rounded-lg">
        <p class="text-blue-800 font-medium">Mix Ionic and Tailwind as needed.</p>
      </div>

      <ion-button expand="block" class="mt-4"> Get Started </ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
} from '@ionic/vue'
</script>
```

### Step 7: Add Native Platforms

First, build your web app:

```bash
npm run build
```

Then add platforms:

```bash
# iOS (requires macOS with Xcode)
npx cap add ios

# Android (requires Android Studio)
npx cap add android
```

This creates `ios/` and `android/` folders with native projects.

### Step 8: Run on Device/Simulator

```bash
# Sync your web build to native projects
npx cap sync

# Open in Xcode
npx cap open ios

# Open in Android Studio
npx cap open android
```

From Xcode or Android Studio, you can run on simulators or real devices.

### Step 9: Development Workflow

For day-to-day development:

```bash
# Web development (fast iteration)
npm run dev

# When ready to test on device
npm run build && npx cap sync
npx cap open ios  # or android
```

### Live Reload on Device (Optional)

For faster mobile testing, enable live reload:

```bash
npm run dev -- --host
```

Then update `capacitor.config.ts`:

```typescript
const config: CapacitorConfig = {
  appId: 'com.example.myapp',
  appName: 'My App',
  webDir: 'dist',
  server: {
    url: 'http://YOUR_LOCAL_IP:5173',
    cleartext: true,
  },
}
```

Run `npx cap sync` and launch the app — it connects to your dev server.

> **Note:** Remove the `server` config before building for production!

---

## Part 7: Choosing Your UI Approach

You have three options for building UI:

| Approach          | Best For                                                                |
| ----------------- | ----------------------------------------------------------------------- |
| **Ionic only**    | Native mobile feel, less custom styling                                 |
| **Tailwind only** | Full design control, web-focused                                        |
| **Hybrid**        | Mix both — Ionic for navigation/structure, Tailwind for custom sections |

For this guide, we'll use the **hybrid approach** — Ionic handles mobile navigation patterns, Tailwind handles custom styling.

---

## Part 8: Creating Your First Components

Let's build a simple base button component to establish patterns.

### Create `src/components/ui/BaseButton.vue`

```vue
<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
})

const variantClasses = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}
</script>

<template>
  <button
    :class="[
      'rounded-lg font-medium transition-colors min-h-[44px]',
      'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      variantClasses[variant],
      sizeClasses[size],
    ]"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>
```

### Usage

```vue
<template>
  <BaseButton variant="primary" size="lg"> Get Started </BaseButton>
</template>
```

---

## Part 9: Type Definitions

Create your TypeScript interfaces early. This pays dividends as your app grows.

### Create `src/types/index.ts`

```typescript
export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
}

// Add more interfaces as your app grows
```

---

## Part 10: Your First Pinia Store

Pinia stores hold your global state. Let's create a simple example.

### Create `src/stores/appStore.ts`

```typescript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  // State
  const isLoading = ref(false)
  const isSidebarOpen = ref(false)

  // Getters
  const sidebarState = computed(() => (isSidebarOpen.value ? 'open' : 'closed'))

  // Actions
  function toggleSidebar() {
    isSidebarOpen.value = !isSidebarOpen.value
  }

  function setLoading(value: boolean) {
    isLoading.value = value
  }

  return {
    isLoading,
    isSidebarOpen,
    sidebarState,
    toggleSidebar,
    setLoading,
  }
})
```

### Usage in Components

```vue
<script setup lang="ts">
import { useAppStore } from '@/stores/appStore'

const appStore = useAppStore()
</script>

<template>
  <button @click="appStore.toggleSidebar">Toggle Sidebar</button>
</template>
```

---

## Part 11: Routing (Non-Ionic)

If you're **not** using Ionic, here's the standard Vue Router setup. (If using Ionic, skip this — we covered it in Part 6.)

### Update `src/router/index.ts`

```typescript
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/AboutView.vue'),
    },
  ],
})

export default router
```

Lazy loading with `import()` keeps your initial bundle small.

---

## Summary

You now have a modern Vue 3 application with:

- **Vite** for fast development and builds
- **TypeScript** for type safety
- **Pinia** for state management
- **Vue Router** (or Ionic Router) for navigation
- **Tailwind CSS v4** for styling
- **Ionic** for mobile-optimized UI components
- **Capacitor** for native iOS/Android builds
- **PWA support** (optional) for installable web apps

This foundation gives you **three deployment targets from one codebase**:

1. **Web** — Deploy to any static host
2. **iOS** — Submit to App Store
3. **Android** — Submit to Google Play

---

## Next Steps

From here, you might want to:

1. **Add authentication** — Auth0, Firebase, or custom JWT
2. **Connect to an API** — Create a service layer with Axios or fetch
3. **Add native features** — Camera, push notifications, local storage via Capacitor plugins
4. **Add testing** — Unit tests with Vitest, E2E with Playwright
5. **Deploy web** — Vercel, Netlify, or any static host
6. **Publish mobile** — App Store Connect (iOS), Google Play Console (Android)

---

## Useful Commands Reference

```bash
# Development
npm run dev                    # Start dev server
npm run build                  # Build for production

# Capacitor
npx cap sync                   # Sync web build to native projects
npx cap open ios               # Open iOS project in Xcode
npx cap open android           # Open Android project in Android Studio
npx cap run ios                # Build and run on iOS simulator
npx cap run android            # Build and run on Android emulator

# Adding Capacitor plugins
npm install @capacitor/camera  # Example: camera plugin
npx cap sync                   # Always sync after adding plugins
```

Happy coding!

---

_Found this helpful? Save it for reference and share it with your team._
