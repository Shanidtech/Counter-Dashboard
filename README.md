# React Counter Dashboard

A clean, responsive counter dashboard built with React and Vite. Use the controls to increase, decrease, or reset the value while exploring React state and functional state updates.

## Screenshot

> Screenshot coming soon. Capture the running dashboard and add it as `public/counter-dashboard.png` to display it here.

## Features

- Increase or decrease the counter by one.
- Set a custom initial value with validation.
- Reset the counter to the configured initial value.
- Responsive layout for mobile, tablet, and desktop screens.
- Accessible button labels, keyboard focus styles, and an announced counter value.
- State is managed in React and is not saved between page visits.

## Technologies

- React
- JavaScript (ES6+)
- Vite
- HTML5 and CSS3
- React `useState` Hook
- Lucide React icons

## Run locally

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install and start

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Production build

```powershell
npm run lint
npm run build
npm run preview
```

## Project structure

```text
react-counter-dashboard/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
└── LICENSE
```

## React concepts demonstrated

- **Component state:** `useState` stores the current count, configured initial value, input value, and validation feedback.
- **Controlled components:** the initial-value input receives its value from React state and updates through `onChange`.
- **Form validation:** the Apply action accepts safe whole numbers and rejects empty, decimal, or invalid input.
- **Functional state updates:** increment and decrement receive the previous value, so each update is based on the latest state.
- **Event handling:** button clicks call small handler functions.
- **Derived values:** the dashboard calculates the difference from the starting value during render.

### Counter logic

```jsx
const [count, setCount] = useState(0);
const [initialValue] = useState(0);

const increment = () => setCount((prev) => prev + 1);
const decrement = () => setCount((prev) => prev - 1);
const reset = () => setCount(initialValue);
```

The functional updater form (`prev => ...`) makes each increment or decrement depend on the latest queued state. Reset uses the stored starting value. The counter intentionally uses in-memory React state only; it has no browser storage, API, or database integration.

## Possible future improvements

- Add optional step sizes or minimum/maximum limits.
- Add focused component tests.

## Author

**Muhammed Shanid**

- GitHub: [Shanidtech](https://github.com/Shanidtech)
- Portfolio: [shanid-portfolio-ecru.vercel.app](https://shanid-portfolio-ecru.vercel.app)
- LinkedIn: [Muhammed Shanid](https://www.linkedin.com/in/muhammed-shanid-p/)

## License

This project is available under the [MIT License](./LICENSE).
