# React Counter Dashboard

A clean, responsive counter dashboard built with React and Vite. Use the controls to increase, decrease, or reset the value while exploring React state and functional state updates.

## Screenshot

> Screenshot coming soon. Capture the running dashboard and add it as `public/counter-dashboard.png` to display it here.

## Features

- Increase or decrease the counter by one.
- Set a custom initial value with validation.
- Set a custom positive whole-number step value.
- Increase and decrease using the configured step.
- Set minimum and maximum counter limits.
- Prevent the counter from crossing its active boundaries.
- Reset the counter to the configured initial value.
- Record successful counter actions in latest-first activity history.
- Clear history or view an empty history state.
- View current value, total actions, highest value, and lowest value statistics.
- View the latest 12 successful values in a responsive activity line chart.
- Show success, warning, and error toast notifications with manual close and auto-dismiss.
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
- Recharts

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
│   ├── components/
│   │   ├── ActivityChart.jsx
│   │   ├── CounterCard.jsx
│   │   ├── Header.jsx
│   │   ├── HistoryPanel.jsx
│   │   ├── SettingsPanel.jsx
│   │   ├── StatsCards.jsx
│   │   └── Toast.jsx
│   ├── hooks/
│   │   └── useCounter.js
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

- **Component state:** `useState` stores the current count, configured initial value, step value, minimum and maximum limits, input values, and validation feedback.
- **Controlled components:** the initial-value input receives its value from React state and updates through `onChange`.
- **Form validation:** the Apply action accepts safe whole numbers and rejects empty, decimal, or invalid input.
- **State updates:** increment and decrement calculate a bounded next value before updating the counter and history.
- **Boundary logic:** `Math.min()` prevents values above the maximum and `Math.max()` prevents values below the minimum.
- **Arrays in React:** history is stored as an array of action objects.
- **Immutable updates:** the spread operator prepends new history entries without mutating the previous array.
- **Rendering lists:** `map()` displays each entry with a unique key, result, action name, and time.
- **Derived versus stored state:** the current value is rendered from `count`, while an aggregate statistics state stays synchronized with every successful action.
- **Statistics:** `Math.max()` and `Math.min()` update the highest and lowest values without scanning or mutating the history list.
- **Data visualization:** Recharts `LineChart`, `ResponsiveContainer`, axes, grid, line, and tooltip turn counter data into a responsive chart.
- **Chart data:** each successful action adds an object with a label and value, then keeps only the latest 12 points.
- **Conditional rendering:** the toast is rendered only while a notification exists and changes appearance by type.
- **Side effects:** `useEffect` starts an auto-dismiss timer and returns a cleanup function to clear it safely.
- **Component composition:** `App` assembles focused components and passes the hook state through props.
- **State ownership:** `useCounter` owns shared behavior, while presentational components receive data and callbacks.
- **Custom Hooks:** `useCounter` packages reusable counter state, validation, history, statistics, chart data, and notifications.
- **Lifting state up:** related dashboard components stay synchronized because their shared state lives in the hook used by `App`.
- **Event handling:** button clicks call small handler functions.
- **Derived values:** the dashboard calculates the difference from the starting value during render.

### Counter logic

```jsx
const [count, setCount] = useState(0);
const [initialValue] = useState(0);
const [step, setStep] = useState(1);
const [minimum, setMinimum] = useState(0);
const [maximum, setMaximum] = useState(100);
const [history, setHistory] = useState([]);
const [statistics, setStatistics] = useState({
  totalActions: 0,
  highestValue: 0,
  lowestValue: 0,
});
const [chartData, setChartData] = useState([{ name: "Start", value: 0 }]);
const [toast, setToast] = useState(null);

useEffect(() => {
  if (!toast) return undefined;
  const timeoutId = setTimeout(() => setToast(null), 3500);
  return () => clearTimeout(timeoutId);
}, [toast]);

const increment = () => {
  const nextCount = Math.min(maximum, count + step);
  if (nextCount !== count) setCount(nextCount);
};
const decrement = () => {
  const nextCount = Math.max(minimum, count - step);
  if (nextCount !== count) setCount(nextCount);
};
const reset = () => setCount(initialValue);

const addHistoryEntry = (action, value) => {
  const entry = { action, value };
  setHistory((previousHistory) => [entry, ...previousHistory]);
};

const recordSuccessfulAction = (action, value) => {
  addHistoryEntry(action, value);
  setStatistics((previous) => ({
    totalActions: previous.totalActions + 1,
    highestValue: Math.max(previous.highestValue, value),
    lowestValue: Math.min(previous.lowestValue, value),
  }));
  setChartData((previousData) => [
    ...previousData,
    { name: action, value },
  ].slice(-12));
};
```

The current value is already available in `count`, so it does not need a second copy. The custom `useCounter` hook owns the shared state and exposes a small API of values and callbacks to the components. The statistics aggregate is updated in the same helper that records a successful action, keeping total, highest, and lowest values synchronized. Chart data is also updated there and trimmed with `.slice(-12)`. Toast timing is a side effect, so `useEffect` owns the timer and cleanup. Clearing visible history does not erase the statistics or chart. All data is intentionally stored only in React `useState`; it resets when the page refreshes and does not use browser storage.

## Possible future improvements

- Add focused component tests.
- Add activity charts.
- Organize the dashboard into reusable components.

## Author

**Muhammed Shanid**

- GitHub: [Shanidtech](https://github.com/Shanidtech)
- Portfolio: [shanid-portfolio-ecru.vercel.app](https://shanid-portfolio-ecru.vercel.app)
- LinkedIn: [Muhammed Shanid](https://www.linkedin.com/in/muhammed-shanid-p/)

## License

This project is available under the [MIT License](./LICENSE).
