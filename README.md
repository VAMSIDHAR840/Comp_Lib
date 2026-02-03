# BizViz Core Library

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 12.2.18. It is designed as a common library to be used by other projects.

## Development Server

To develop and verify your changes, follow these steps:

1. **Build the component library**: Ensure your workspace path is set to `bizviz-core-library`, then run:
   `ng build component-library`

2. **Link the library**: Run the following command to link the library:
   `npm run link-library`

3. **Start the development server**: After linking, start the server using:
   `ng serve --port 3500`

Open a browser and navigate to `http://localhost:3500/`. The app will automatically reload when you make changes to the source files.

⚠ **Important**: Follow the above three steps whenever you make file changes in the library to reflect them in the UI.

## Using the Library in Other Projects

Once the library is complete, you can integrate it into your projects by following these steps:

1. Navigate to the `dist/component-library` directory in the terminal.
2. Run:
   `npm pack`
3. This will generate a file named `component-library-0.0.1.tgz`.
4. Copy this file into your project's `lib` folder (located in the root directory).
5. Remove `component-library` from package.json to avoid cache issue. Run `npm install`.
6. Install the library in your project:
   `npm install ./lib/component-library-0.0.1.tgz`

## Code Scaffolding

To generate a new component, run:
`ng generate component component-name`

You can also generate other Angular entities such as directives, pipes, services, classes, guards, interfaces, enums, and modules using:

`ng generate directive|pipe|service|class|guard|interface|enum|module`

## Build

Run the following command to build the project. The build artifacts will be stored in the `dist/` directory:

`ng build`

## Running Unit Tests

To execute unit tests via [Karma](https://karma-runner.github.io), run:

`ng test`

## Running End-to-End Tests

To execute end-to-end tests, first, add a package that supports end-to-end testing, then run:

`ng e2e`

## Further Help

For additional help with Angular CLI, use:

`ng help`

or refer to the [Angular CLI Overview and Command Reference](https://angular.io/cli).

## Before Committing Code

Ensure your code is properly formatted before committing by running:

`npm run lint:format`

This command formats each file using Prettier.
