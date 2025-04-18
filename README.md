## To Run This Project:

### Step 1: Clone the Repository

```sh
git clone https://github.com/UOA-CS732-S1-2025/cs732-assignment-vonner04.git
```

### Step 2: Navigate to the Project Directory

```sh
cd cs732-assignment-vonner04
```

### Step 3: Install Dependencies

```sh
npm install
```

### Step 4: Run the Development Server

```sh
npm run dev
```

The application should now be running locally. Visit the URL provided in your terminal (typically http://localhost:5173) to view the application in your browser.

## Project Scaffolding & Application Structure

To get started with creating your own Vue project, ensure that you have [npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm) installed
website

### Project Scaffolding via Vite:

```sh
npm create vue@latest
# Follow the CLI prompts to configure your project (you can choose features like Pinia, Vue Router, TypeScript, etc.).
cd <project_name>
npm install
npm run dev
```

This codebase selected: JSX Support, Router, Pinia and Prettier.

### Application Structure:

The following image is the result of npm create vue@latest.

<div align="center"><img src="readme-assets/initial-application-structure.png"/>
</div>

The important folders and files to take note of are:

- [`components/`](tech-demo/src/components/) folder – holds reusable .vue files for UI elements

- [`router/`]() – contains Vue Router setup and route definitions

- [`stores/`]() – used for state management logic, typically with Pinia

- [`views/`]() – contains page-level components that are rendered based on the current route

- [`App.vue]()` – the root component that serves as the main layout and entry point for the app’s structure

- [`main.js]()` – the main entry point where Vue is initialized and the app is mounted. It’s also where plugins like Vue Router and Pinia are configured and connected

## Core Features of Vue

1. **Declarative Rendering**: This means you describe what the UI should look like based on the current state, and Vue takes care of updating the DOM as that state changes.

2. **Reactivity**: Vue tracks changes in your application's state and updates the DOM automatically.

### Example from Codebase:

We can see a demonstration of Vue's Declarative & Reactive feature from Line 27 to 35 in [`CustomerCarousel.vue`](https://github.com/UOA-CS732-S1-2025/cs732-assignment-vonner04/blob/main/tech-demo/src/components/home/CustomerCarousel.vue#L27-L35).

<!--prettier-ignore-->
```vue
<div class="carousel-track" ref="trackRef">
    <img
      v-for="(img, index) in carousel.images"
      :key="index"
      :src="img"
      :class="getClass(index)"
      alt="carousel"
    />
</div>
```

Right now think of the carousel object e.g, '**carousel**.images', '**carousel**.prevImage', etc., as an object that contains the state of the carousel and functions that update the current state.

In this exemplar we are making use of the Declarative Rendering feature via:

- Usage of **v-for** directive: (Declarative)\
  In essence, it is used to render a list of elements based on an array. In this case, it iterates over the carousel.images array, rendering an `<img>` tag for each image within the array. Vue atomatically updates the DOM when the carousel.images array changes, ensuring the UI stays in sync with the state.
- Dynamic attributes **:src** and **:class**: (Declarative)\
  The `:src` and `:class` bindings dynamically set the image source and CSS classes based on the current state, ensuring the UI reflects the latest data.
- carousel object via [useCarouselStore()](https://github.com/UOA-CS732-S1-2025/cs732-assignment-vonner04/blob/main/tech-demo/src/components/home/CustomerCarousel.vue#L8) (Reactive) \
  The [`useCarouselStore`](https://github.com/UOA-CS732-S1-2025/cs732-assignment-vonner04/blob/main/tech-demo/src/stores/carousel.js) function provides access to a reactive store containing the carousel's state, such as images and the current index. When the state within the store changes (e.g., automatic navigation to the next image), Vue automatically updates the DOM to reflect these changes, thanks to its Reactivity feature.

  ![](readme-assets/declarative.gif)

### Additional Concepts: (Composables)

Essentially, composables are functions that utilises Vue's Composition API to encapsulate and reuse a stateful logic. They allow you to extract reactive state and related logic from components, making the code more modular and maintainable.

An example of a composable is the [automatic spinning](https://github.com/UOA-CS732-S1-2025/cs732-assignment-vonner04/blob/main/tech-demo/src/composables/useAutoCarousel.js) function.

#### The Composable:

<!--prettier-ignore-->
```vue
import { onMounted, onUnmounted } from 'vue'

/**
 * Automatically advance a carousel every intervalMs milliseconds.
 * The spin function is a callback that should perform a single spin move on the carousel.
 * @param {function} spin - called every intervalMs milliseconds to advance the carousel
 * @param {number} [intervalMs=10000] - milliseconds to wait between each carousel spin
 */
export function useAutoCarousel(spin, intervalMs = 10000) {
  let intervalId

  onMounted(() => {
    intervalId = setInterval(() => {
      spin()
    }, intervalMs)
  })

  onUnmounted(() => {
    clearInterval(intervalId)
  })
}
```

By defining the above function as a composable we are able to utilise it on different Vue components( [CustomerCarousel.vue](https://github.com/UOA-CS732-S1-2025/cs732-assignment-vonner04/blob/main/tech-demo/src/components/home/CustomerCarousel.vue#L21) and [Background.vue](https://github.com/UOA-CS732-S1-2025/cs732-assignment-vonner04/blob/main/tech-demo/src/components/games/Background.vue#L12)) with similar functionalities but different User Interface.

![](readme-assets/composable.gif)

## Development Tools:

### Syntax Highlighting:

Most modern IDEs and editors support Vue syntax highlighting — either natively or via a plugin.

In VS Code, however, syntax highlighting for .vue files requires installing an extension like Volar.

![](readme-assets/volar.gif)

### Built-in Development Tools:

#### Component Inspector:

Highlights the actual part of the DOM being rendered and tells you which component is responsible for it. It’s a powerful way to find exactly where to make changes in your code.

#### Component Navigator

It lets you inspect and navigate your component tree in a hierarchical way. You can click through components and see their props, state, and structure — super helpful for debugging or understanding the app layout.

<div align="center"><img src = "readme-assets/component-nav.png" width = 500/></div>

## Vue Router:

### Initial Setup

### Creating the Router Instance

### Registering Router Instance to the App

### RouterView

### RouterLink

    - function + purpose
    - renders `<a>` under the hood
    - active styling
    - custom styling

## Pinia (State Management)

### Initial Setup

- Getting Started

### Use Cases

## React Counterparts
