# Animation

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.2.21.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


# Angular Fade In / Fade Out Animation (Beginner Guide)

This README explains **Angular animations from scratch** using a simple
**fade-in / fade-out animation**.

It is written for **Angular 18 (standalone components)** and **absolute beginners**.

---

## 1. What are Angular Animations?

Angular animations allow you to **animate HTML elements** when:
- they appear
- they disappear
- their state changes

Angular animations are:
- written in **TypeScript**
- managed by Angular’s **animation engine**
- more powerful than plain CSS animations

---

## 2. Enable Animations (VERY IMPORTANT)

Animations do **not work by default** in Angular.

You must enable them in `main.ts`.

### main.ts

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [provideAnimations()]
});


## Syntax Breakdown (Don’t Panic 😄)

Angular animations may look scary at first, but the structure is very simple.

### Basic Syntax

```ts
trigger('fadeAnimation', [
  transition(':enter', [...]),
  transition(':leave', [...])
])
