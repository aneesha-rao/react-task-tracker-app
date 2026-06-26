# React Task Tracker App

A modern React application with a complete layout including Header, Footer, Sidebar Navigation, and a Todo Task Management component.

## Features

- **Header**: Navigation header with profile and logout buttons
- **Footer**: Footer with links and copyright information
- **Sidebar**: Left-side navigation menu with multiple sections
  - Todo Tasks
  - Dashboard
  - Settings
- **Todo Component**: Full-featured task management with:
  - Add new tasks
  - Mark tasks as complete/incomplete
  - Delete tasks
  - Task statistics (total, completed, pending)
  - Progress bar tracking
  - Empty state messaging
  - Keyboard support (Enter to add task)

## Project Structure

```
react-task-tracker-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── Footer.js
│   │   ├── Footer.css
│   │   ├── Sidebar.js
│   │   ├── Sidebar.css
│   │   ├── TodoComponent.js
│   │   └── TodoComponent.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/aneesha-rao/react-task-tracker-app.git
cd react-task-tracker-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Usage

### Adding a Task
1. Enter a task description in the input field
2. Click "+ Add Task" button or press Enter

### Completing a Task
1. Click the checkbox next to a task to mark it as complete/incomplete

### Deleting a Task
1. Click the "✕" button on the right side of the task

### Navigation
1. Use the sidebar menu to navigate between:
   - Todo Tasks (main feature)
   - Dashboard (placeholder)
   - Settings (placeholder)

## Technologies Used

- React 18.2.0
- CSS3 with Flexbox
- Modern JavaScript (ES6+)

## Design Features

- **Modern Color Scheme**: Gradient header (purple to blue)
- **Dark Sidebar**: Professional navigation design
- **Responsive Layout**: Works on different screen sizes
- **Smooth Transitions**: Hover effects and animations
- **User-Friendly**: Intuitive interface with visual feedback

## Component Details

### App Component
Main component that manages the active navigation state and renders the selected component.

### Header Component
Displays the application title and user action buttons (Profile, Logout).

### Footer Component
Contains copyright information and navigation links.

### Sidebar Component
Left navigation menu with three menu items for different sections.

### TodoComponent
Full-featured todo manager with:
- Task input field
- Task list with checkboxes and delete buttons
- Real-time statistics
- Visual progress bar

## Future Enhancements

- Add due dates to tasks
- Implement task categories/tags
- Add task priority levels
- Implement local storage for data persistence
- Add task filtering and sorting
- Implement dark mode toggle
- Add task editing functionality

## License

MIT

## Author

Aneesha Rao
