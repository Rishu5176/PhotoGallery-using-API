# React Pagination App

A simple React application that fetches images from the Picsum Photos API and displays them in a responsive gallery. It includes pagination controls that allow users to navigate between pages using **Previous**, **Next**, and a **dropdown for direct page selection**.

## Features

- Fetches images using the Picsum Photos API
- Displays 10 images per page
- Pagination using Previous and Next buttons
- Dropdown to jump directly to a specific page
- Dynamic page updates using React state
- Loading state while fetching images
- Responsive image gallery
- Built using React Hooks (`useState`, `useEffect`)
- API integration using Axios

## Tech Stack

- React.js
- JavaScript
- Tailwind CSS
- Axios
- Picsum Photos API

## API Used

[Lorem Picsum API](https://picsum.photos/v2/list)

Example API request:

```url
https://picsum.photos/v2/list?page=1&limit=10
```

## How It Works

1. The application maintains the current page number using React's `useState`.
2. Axios fetches image data from the Picsum API based on the selected page.
3. `useEffect` triggers a new API request whenever the page number changes.
4. Images are displayed using reusable Card components.
5. Users can navigate through pages using Previous and Next buttons.
6. The dropdown allows users to jump directly to a specific page.

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/react-pagination-app.git
```

### 2. Navigate to the project directory

```bash
cd react-pagination-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Project Structure

```text
src/
├── Components/
│   └── Card.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Learning Outcomes

- Understanding React state management
- Using `useEffect` for API calls
- Fetching data using Axios
- Handling pagination
- Implementing dropdowns in React
- Creating reusable components
- Working with dynamic API data

## Author

**Rishu Kumar Rana**

---

If you found this project useful, feel free to star ⭐ the repository.
