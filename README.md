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

## Core Features of Vue

### 1) Declarative

This means you describe what the UI should look like based on the current state, and Vue takes care of updating the DOM as that state changes.

#### Example from Codebase:

We can see a demonstration of Vue's Declarative feature from Line 24 to 38 in [`CustomerCarousel.vue`](https://github.com/UOA-CS732-S1-2025/cs732-assignment-vonner04/blob/main/tech-demo/src/components/home/CustomerCarousel.vue#L24-L38).

```vue
<template>
	<div class="carousel">
		<button @click="carousel.prevImage">|</button>
		<div class="carousel-track" ref="trackRef">
			<img v-for="(img, index) in carousel.images" :key="index" :src="img" :class="getClass(index)" alt="carousel" />
		</div>
		<button @click="carousel.nextImage">|</button>
	</div>
</template>
```

### 2) Reactivity

Vue tracks changes in your application's state and updates the DOM automatically.

- [insert examples from codebase]

## Tooling & Application Structure:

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

### Syntax Highlighting:

Most modern IDEs and editors support Vue syntax highlighting — either natively or via a plugin.

In VS Code, however, syntax highlighting for .vue files requires installing an extension like Volar.

- insert gif in action

### Built-in Development Tools:

#### Component Inspector: [image here]

Highlights the actual part of the DOM being rendered and tells you which component is responsible for it. It’s a powerful way to find exactly where to make changes in your code.

- insert gif in action

#### Component Navigator [image here]

It lets you inspect and navigate your component tree in a hierarchical way. You can click through components and see their props, state, and structure — super helpful for debugging or understanding the app layout.

- insert gif in action

## Vue Router:

### Initial Setup

- Creating the Router instance
- Registering Vue Router to the App

### RouterView

### RouterLink

    - function + purpose
    - renders `<a>` under the hood
    - active styling
    - custom styling

### Use Cases

## Pinia (State Management)

### Initial Setup

- Getting Started

### Use Cases

## React Counterparts
