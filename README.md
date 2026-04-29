# Task Manager Application

A modern, responsive Task Manager application built with Angular 21. This application allows users to easily track, manage, and organize their daily tasks with features like filtering, sorting, and persistent local storage.

## Features

- **Create, Read, Update, Delete (CRUD):** Full task management lifecycle.
- **Local Storage Persistence:** Tasks are saved in the browser's local storage so you don't lose them when you refresh or close the tab.
- **Filtering:** Quickly filter your tasks by Priority (High, Medium, Low) or Status (Pending, In Progress, Completed).
- **Sorting:** Organize tasks by Due Date, Priority, or Creation Date. New tasks automatically appear at the top.
- **Modern Angular Features:** Built leveraging Angular's newest features, including Signals for highly responsive state management and reactivity.
- **Responsive Design:** A clean, accessible, and responsive user interface that works beautifully on both desktop and mobile devices.

## Tech Stack

- **Framework:** Angular 21
- **Styling:** Vanilla CSS / Modern CSS Variables
- **Language:** TypeScript
- **Package Manager:** npm

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (Version 18.13.0 or higher)
- Angular CLI (`npm install -g @angular/cli`)

### Installation

1. Clone the repository or extract the project files to your local machine.
2. Navigate into the project directory:
   ```bash
   cd task-manager
   ```
3. Install the required dependencies:
   ```bash
   npm install
   ```

### Development Server

Run the following command to start the development server:

```bash
ng serve
```

Once the server has started, navigate to `http://localhost:4200/` in your browser. The application will automatically reload if you change any of the source files.

## Project Structure

- `src/app/models/` - Contains TypeScript interfaces defining the structure of tasks and filtering options.
- `src/app/services/` - Contains the `TaskService` responsible for business logic, data manipulation, and saving/retrieving tasks from Local Storage.
- `src/app/components/` - Contains all modular UI components such as `task-list`, `task-item`, and `task-form`.

## Building for Production

To build the project for a production environment, run:

```bash
ng build
```

The build artifacts will be stored in the `dist/` directory.

## Testing

To execute unit tests using the Karma test runner

```bash
ng test
```
