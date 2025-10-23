# Laravel Vue DOM Manipulation

This repository is a lab or implementation of using Vue.js on Laravel for DOM manipulation only.

## About this project

This project demonstrates how to integrate Vue.js into a Laravel application to enhance frontend interactivity without building a full single-page application (SPA). The focus is on using Vue.js to manipulate the DOM, manage component states, and handle user interactions within a traditional Laravel Blade template structure.

## Key Features

-   **Vue Components in Blade:** Learn how to embed and use Vue components directly within your Laravel Blade files.
-   **DOM Manipulation:** See examples of how Vue.js can be used to reactively update the DOM based on user input or other events.
-   **Laravel Mix:** Understand how Laravel Mix is configured to compile Vue.js components and other assets.

## Getting Started

### Prerequisites

-   PHP >= 8.1
-   Composer
-   Node.js & npm or bun

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/itsgitz/laravel-vue-dom.git
    ```
2.  Install PHP dependencies:
    ```bash
    composer install
    ```
3.  Install frontend dependencies:
    ```bash
    npm install
    ```
    or
    ```bash
    bun install
    ```
4.  Create a copy of the `.env.example` file and name it `.env`:
    ```bash
    cp .env.example .env
    ```
5.  Generate an application key:
    ```bash
    php artisan key:generate
    ```
6.  Run the development server:
    ```bash
    php artisan serve
    ```
7.  In a separate terminal, compile the frontend assets:
    ```bash
    npm run dev
    ```
    or
    ```bash
    bun run dev
    ```

## Contributing

Contributions are welcome! Please feel free to submit a pull request.

## License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).