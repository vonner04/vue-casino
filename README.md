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

For starting the development process, the important folders and files to take note of are:

- [`components/`](tech-demo/src/components/) folder – holds reusable .vue files for UI elements.

- [`router/`](tech-demo/src/router/) – contains Vue Router setup and route definitions.

- [`stores/`](tech-demo/src/stores/) – used for state management logic, typically with Pinia.

- [`views/`](tech-demo/src/views/) – contains page-level components that are rendered based on the current route.

- [`App.vue`](tech-demo/src/App.vue) – the root component that serves as the main layout and entry point for the app’s structure.

- [`main.js`](tech-demo/src/main.js) – the main entry point where Vue is initialized and the app is mounted. It’s also where plugins like Vue Router and Pinia are configured and connected.

## Core Features of Vue

1. **Declarative Rendering**: This means you describe what the UI should look like based on the current state, and Vue takes care of updating the DOM as that state changes.

2. **Reactivity**: Vue tracks changes in your application's state and updates the DOM automatically.

### Example from Codebase:

We can see a demonstration of Vue's Declarative & Reactive feature from Line 27 to 35 in [`CustomerCarousel.vue`](https://github.com/UOA-CS732-S1-2025/cs732-assignment-vonner04/blob/main/tech-demo/src/components/home/CustomerCarousel.vue#L27-L35).

<!--prettier-ignore-->
```js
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
``` js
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

![](readme-assets/component-ins.gif)

#### Component Navigator

It lets you inspect and navigate your component tree in a hierarchical way. You can click through components and see their props, state, and structure — super helpful for debugging or understanding the app layout.

<div align="center"><img src = "readme-assets/component-nav.png" width = 500/></div>

## Vue Router:

### Initial Setup:

There are 2 key steps we must do to allow our application to use the Vue Router: creating the router instance and registering it to the app.

#### Creating the Router Instance

This is defined within the [router](tech-demo/src/router/) folder.

```js
import { createRouter, createWebHistory } from "vue-router";
//Eager-loading of component
import HomeView from "@/views/HomeView.vue";
/**
 * We call the create router instance and provide it the options:
 * history and routes.
 */
const router = createRouter({
	/**
	 * There are 3 history modes: createWebHistory(), createWebHashHistory(), and
	 * createMemoryHistory(). Generally for browser applications, you'd want to use
	 * createWebHistory(). More info can be found in the link below:
	 *
	 * https://router.vuejs.org/guide/essentials/history-mode
	 *
	 */
	history: createWebHistory(import.meta.env.BASE_URL),

	/**
	 * Within the routes option, each route definition via {...} is where the
	 * mapping of URL(`path:`) paths to components are set. The component
	 * specfied by the `component:` option is the one that will be rendered
	 * by the <RouterView>. There are 2 ways components are rendered: lazily
	 * and eagerly.
	 */
	routes: [
		{
			//URL Path
			path: "/",
			name: "home",
			//Eager loading of component by importing HomeView at the top of the file.
			component: HomeView,
		},
		{
			path: "/games",
			name: "games",
			//Lazy-loading of component
			component: () => import("@/views/GamesView.vue"),
		},
	],
});

export default router;
```

#### Registering Router Instance to the App

This can be found in the [main.js](tech-demo/src/main.js) file.

```js
import "./assets/main.css";

import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router"; //import Vue Router library

const app = createApp(App); //Create our App instance (App.vue)

app.use(createPinia());
app.use(router); //Register it as a plugin to our App.vue application.

app.mount("#app");
```

### RouterView

It's essentially the placeholder in which the component for the currently active route / URL path will be rendered.

```vue
<script setup>
import { RouterView } from "vue-router";
import NavBar from "@/components/nav/NavBar.vue";
</script>

<template>
	<div class="wrapper">
		<NavBar />
		<!-- Over here RouterView is used in order to render components -->
		<!-- of currently active routes. -->
		<RouterView />
	</div>
</template>

<style scoped>
.wrapper {
	display: flex;
	flex-direction: column;
	height: 100%;
	width: 100%;
}
</style>
```

### RouterLink

[RouterLink](https://github.com/UOA-CS732-S1-2025/cs732-assignment-vonner04/blob/main/tech-demo/src/components/nav/NavBar.vue#L7-L8) provides a declarative navigation to a specfied route (i.e, "to=/games"). Under the hood it renders an `<a>` tag with `href="/games"` \
![](readme-assets/href.png)

We can apply active styling through `router-link-exact-active` within the `<style>` block. This ensures that ancestor routes also do not get applied the active-styling when the current location path is a descendant, contrary to `router-link-active`.

| Styling                       | Result                            |
| ----------------------------- | --------------------------------- |
| ![](readme-assets/active.png) | ![](readme-assets/active-res.png) |

(Active Link colored into a green font)\
Alternatively we can also do some [custom styling](tech-demo/src/components/home/ButtonPlay.vue#L6-L13):

```vue
<RouterLink to="/games" custom v-slot="{ navigate }">
    <div class="container-button-play">
      <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5v14l11-7z" />
      </svg>
      <p @click="navigate">Play Now</p>
    </div>
  </RouterLink>
```

How does this give us full control over what is rendered?

- `custom` prop: This tells Vue Router "Don't render a default `<a>` tag. I will render my own HTML."
- `v-slot="{navigate}"`: This allows you to access values or functions provided by the `<RouterLink>` component. By extracting the navigate function we can allow our custom-styled RouterLink to navigate to any route we have defined. In this case we are navigating to `/games` based on our `to` prop in the RouterLink tag.
- `@click="navigate"`: This attaches a click event to our custom element i.e., the `<p>` tag which performs the route change.

![](readme-assets/custom-link.gif)

## Pinia (State Management)

### Initial Setup

Similar to Vue Router first we create the instance then we register it to the App.

#### Creating the Store Instance

We create our instance using the [defineStore()](tech-demo/src/stores/carousel.js) function and has two arguments to pass:

In line 7 of the linked file, `'carousel'` keyword is passed as the first argument. It's very import as it acts as the unique ID or name that is used by Pinia, internally to register and reference the store.

The second argument is an options object that contains:

- `state`: defines the reactive data your store will manage; in our case, reference to the center image and the list of images.
- `getters`: computed properties based on state.
- `actions`: methods used to update or manipulate the state.

Alternatively, if you've seen the demo, you'll notice that we can also define the carousel store using the Composition API. In this case:

- Any reactive value defined using ref() or reactive() behaves like a value inside the state option.
- Any value returned from computed() functions behaves like a getter.
- Any regular functions behave like actions.

Finally, we explicitly return everything we want to expose from the store. This includes state, computed values, and actions.

#### Carousel Store Alternative (Composition API)

```js
import { defineStore } from "pinia";
import { ref, computed } from "vue";
import gamblerOne from "@/assets/gambler-1.jpg";
import gamblerTwo from "@/assets/gambler-2.jpg";
import gamblerThree from "@/assets/gambler-3.jpg";
import gamblerFour from "@/assets/gambler-4.jpg";

export const useCarouselStore = defineStore("carousel", () => {
	// 🔹 Reactive State
	const images = [gamblerOne, gamblerTwo, gamblerThree, gamblerFour];
	const centerImage = ref(0);

	// 🔹 Computed Getters
	const leftImage = computed(() => {
		return (centerImage.value - 1 + images.length) % images.length;
	});

	const rightImage = computed(() => {
		return (centerImage.value + 1) % images.length;
	});

	// 🔹 Actions
	function nextImage() {
		centerImage.value = (centerImage.value + 1) % images.length;
	}

	function prevImage() {
		centerImage.value = (centerImage.value - 1 + images.length) % images.length;
	}

	// Return everything you want accessible outside
	return {
		centerImage,
		images,
		leftImage,
		rightImage,
		nextImage,
		prevImage,
	};
});
```

#### Registering the Store Instance to the App

Similar to Vue Router, in the main.js file, we import a function from Pinia
`import { createPinia } from 'pinia'` to create a Pinia instance.
Then we call `app.use(createPinia())` to make it available throughout our. This allows all components to access the stores created in the `stores/` folder using the `defineStore()` function within a .vue file.

### Use Cases

As we can see in line 8 of [CustomerCarousel.vue](tech-demo/src/components/home/CustomerCarousel.vue#L8). We access the carousel store via `useCarouselStore()` function. This allows the component to access the current state, actions and getters using the dot notation. For example, `carousel.centerImage`, `carousel.nextImage`, etc. Further usage of the store's state can be seen in the composable class [useCarouselClass.js](tech-demo/src/composables/useCarouselClass.js).

## React Counterparts

For those that are familiar with React for web-development. Here are its counterparts.

### Vue Directives & React Equivalents

|    Vue Directive     | React Equivalent  |                    Example                     |
| :------------------: | :---------------: | :--------------------------------------------: |
|         v-if         |        &&         |         `{isVisible && <p>Hello</p>}`          |
|   v-else-if/v-else   | Ternary Operator  |     `{isA ? <A /> : isB ? <B /> : <C />} `     |
| v-for="item in list" |      .map()       |     `{list.map(item => <li>{item}</li>)}`      |
| v-bind:prop="value"  |   Prop passing    |         `<Component prop={value} />  `         |
|        @event        | onEvent={handler} | `<button onClick={handleClick}>Click</button>` |

### Vue Router & React Router

|        Vue Router         |     React Router      |
| :-----------------------: | :-------------------: |
|      createRouter()       | createBrowserRouter() |
| `<RouterLink to="/home">` |  `<Link to=:\home> `  |
|      `<RouterView/>`      |     `<Outlet/>  `     |

### Pinia vs Redux

|       Concept       |             Pinia             |              Redux               |
| :-----------------: | :---------------------------: | :------------------------------: |
|    Create Store     |         defineStore()         | createSlice() + configureStore() |
| Access in component |          useStore()           |  useSelector() + useDispatch()   |
|        State        |      state(...) or ref()      |        `state` in slices         |
|       Getters       | computed() or getters : {...} |        reselect() library        |
|       Actions       |        actions : {...}        |        Reducer functions         |
