# Task 18: Fetch and Display API Data (React)

## 📌 Project Description

This project demonstrates how to fetch user data from a public REST API and dynamically display it using React.js.

The application uses React Hooks, Fetch API, and reusable components to retrieve and display user information in responsive cards.

## 🎯 Objectives

- Fetch user data from a public API.
- Understand API integration in React.
- Implement `useState` and `useEffect` hooks.
- Handle asynchronous operations using `async/await`.
- Display dynamic data using the JavaScript `map()` method.
- Create reusable components using React Props.
- Implement loading and error-handling functionality.

## 🔗 API Endpoint

**JSONPlaceholder API**

https://jsonplaceholder.typicode.com/users

The API provides the following user information:

- Name
- Email
- Phone
- City
- Company Name

## 🚀 Features

- Fetches user details from an external API.
- Displays user information using reusable card components.
- Shows a loading message while fetching data.
- Displays an error message if the API request fails.
- Responsive card layout.
- CSS hover effects and box shadows.
- Dynamic rendering of user information.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- React.js
- JSX
- Fetch API
- React Hooks

## 📂 Project Structure

```text
React-API-Fetch/
│
├── src/
│   ├── components/
│   │   └── card/
│   │       └── Card.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── public/
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ React Concepts Implemented

### 1. useState Hook

Used to manage three different states:

- `users` – Stores the API response data.
- `isLoading` – Tracks the loading status.
- `errordata` – Stores the error message.

### 2. useEffect Hook

Used to execute the API request when the App component initially renders.

### 3. Fetch API

Used to retrieve user information from the JSONPlaceholder API.

### 4. Async/Await

Handles asynchronous API operations and waits for the response before processing the data.

### 5. Try-Catch-Finally

Used for error handling and managing the loading state.

- `try` – Executes the API request.
- `catch` – Handles errors.
- `finally` – Stops the loading indicator.

### 6. Props

Passes individual user information from the App component to the reusable Card component.

### 7. Map Method

The JavaScript `map()` method iterates through the users array and renders individual Card components dynamically.

## 💻 Installation and Setup

**Step 1: Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**Step 2: Navigate to the project folder**

```bash
cd React-API-Fetch
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open the application**

Open the local URL displayed in your terminal.

Usually:

```text
http://localhost:5173
```

## 📱 Responsive Design

The application uses CSS Flexbox and Media Queries to provide a responsive layout.

- Desktop: Multiple cards displayed in rows.
- Mobile: Cards adjust to the available screen width.
- Hover Effect: Cards move slightly upward with a smooth transition.

## 📚 Learning Outcomes

Through this project, I practiced:

- React Functional Components.
- React Hooks.
- API Integration.
- Fetch API.
- Async/Await.
- Error Handling.
- Props and Component Reusability.
- Array Map Method.
- Conditional Rendering.
- Responsive Web Design.

## 👨‍💻 Author

**Praveen**
LinkedIn Profile: www.linkedin.com/in/praveen-pb
