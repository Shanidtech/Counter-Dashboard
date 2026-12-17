import { useEffect, useState } from "react";

function useCounter() {
  const [count, setCount] = useState(0);
  const [initialValue, setInitialValue] = useState(0);
  const [step, setStep] = useState(1);
  const [minimum, setMinimum] = useState(0);
  const [maximum, setMaximum] = useState(100);
  const [initialInput, setInitialInput] = useState("0");
  const [stepInput, setStepInput] = useState("1");
  const [minimumInput, setMinimumInput] = useState("0");
  const [maximumInput, setMaximumInput] = useState("100");
  const [initialError, setInitialError] = useState("");
  const [stepError, setStepError] = useState("");
  const [limitsError, setLimitsError] = useState("");
  const [settingsMessage, setSettingsMessage] = useState("");
  const [history, setHistory] = useState([]);
  const [statistics, setStatistics] = useState({
    totalActions: 0,
    highestValue: 0,
    lowestValue: 0,
  });
  const [chartData, setChartData] = useState([{ name: "Start", value: 0 }]);
  const [toast, setToast] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
  };

  const closeToast = () => {
    setToast(null);
  };

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timeoutId = setTimeout(() => {
      setToast(null);
    }, 3500);

    return () => clearTimeout(timeoutId);
  }, [toast]);

  const addHistoryEntry = (action, value) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      action,
      value,
      time: new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      }),
    };

    setHistory((previousHistory) => [entry, ...previousHistory]);
  };

  const recordSuccessfulAction = (action, value) => {
    addHistoryEntry(action, value);
    setStatistics((previousStatistics) => ({
      totalActions: previousStatistics.totalActions + 1,
      highestValue: Math.max(previousStatistics.highestValue, value),
      lowestValue: Math.min(previousStatistics.lowestValue, value),
    }));
    setChartData((previousData) => [
      ...previousData,
      { name: action, value },
    ].slice(-12));
    showToast("success", `${action} successful. Counter is now ${value}.`);
  };

  const increment = () => {
    const nextCount = Math.min(maximum, count + step);

    if (nextCount === count) {
      showToast("warning", `The counter is already at its maximum of ${maximum}.`);
      return;
    }

    setCount(nextCount);
    recordSuccessfulAction("Increment", nextCount);
  };

  const decrement = () => {
    const nextCount = Math.max(minimum, count - step);

    if (nextCount === count) {
      showToast("warning", `The counter is already at its minimum of ${minimum}.`);
      return;
    }

    setCount(nextCount);
    recordSuccessfulAction("Decrement", nextCount);
  };

  const reset = () => {
    setCount(initialValue);
    recordSuccessfulAction("Reset", initialValue);
  };

  const handleInitialValueChange = (event) => {
    setInitialInput(event.target.value);
    setInitialError("");
    setSettingsMessage("");
  };

  const handleStepChange = (event) => {
    setStepInput(event.target.value);
    setStepError("");
    setSettingsMessage("");
  };

  const handleMinimumChange = (event) => {
    setMinimumInput(event.target.value);
    setLimitsError("");
    setSettingsMessage("");
  };

  const handleMaximumChange = (event) => {
    setMaximumInput(event.target.value);
    setLimitsError("");
    setSettingsMessage("");
  };

  const applyInitialValue = (event) => {
    event.preventDefault();

    const trimmedValue = initialInput.trim();
    const parsedValue = Number(trimmedValue);

    if (
      trimmedValue === "" ||
      !/^-?\d+$/.test(trimmedValue) ||
      !Number.isSafeInteger(parsedValue)
    ) {
      setInitialError("Enter a valid whole number within the active limits.");
      setSettingsMessage("");
      showToast("error", "Initial value must be a valid whole number.");
      return;
    }

    if (parsedValue < minimum || parsedValue > maximum) {
      setInitialError(`Enter a value between ${minimum} and ${maximum}.`);
      setSettingsMessage("");
      showToast("error", `Initial value must be between ${minimum} and ${maximum}.`);
      return;
    }

    setInitialValue(parsedValue);
    setCount(parsedValue);
    recordSuccessfulAction("Custom initial value", parsedValue);
    setInitialError("");
    setSettingsMessage(`Initial value updated to ${parsedValue}.`);
  };

  const applyStep = (event) => {
    event.preventDefault();

    const trimmedValue = stepInput.trim();
    const parsedValue = Number(trimmedValue);

    if (
      trimmedValue === "" ||
      !/^\d+$/.test(trimmedValue) ||
      parsedValue < 1 ||
      !Number.isSafeInteger(parsedValue)
    ) {
      setStepError("Enter a positive whole number, such as 1 or 5.");
      setSettingsMessage("");
      showToast("error", "Step must be a positive whole number.");
      return;
    }

    setStep(parsedValue);
    setStepError("");
    setSettingsMessage(`Step value updated to ${parsedValue}.`);
    showToast("success", `Step value updated to ${parsedValue}.`);
  };

  const applyLimits = (event) => {
    event.preventDefault();

    const trimmedMinimum = minimumInput.trim();
    const trimmedMaximum = maximumInput.trim();
    const parsedMinimum = Number(trimmedMinimum);
    const parsedMaximum = Number(trimmedMaximum);

    if (
      trimmedMinimum === "" ||
      !/^-?\d+$/.test(trimmedMinimum) ||
      !Number.isSafeInteger(parsedMinimum) ||
      trimmedMaximum === "" ||
      !/^-?\d+$/.test(trimmedMaximum) ||
      !Number.isSafeInteger(parsedMaximum)
    ) {
      setLimitsError("Minimum and maximum must be valid whole numbers.");
      setSettingsMessage("");
      showToast("error", "Minimum and maximum must be whole numbers.");
      return;
    }

    if (parsedMinimum > parsedMaximum) {
      setLimitsError("Minimum must be less than or equal to maximum.");
      setSettingsMessage("");
      showToast("error", "Minimum cannot be greater than maximum.");
      return;
    }

    if (initialValue < parsedMinimum || initialValue > parsedMaximum) {
      setLimitsError(
        `The configured initial value must be between ${parsedMinimum} and ${parsedMaximum}.`,
      );
      setSettingsMessage("");
      showToast("error", "Limits would exclude the configured initial value.");
      return;
    }

    setMinimum(parsedMinimum);
    setMaximum(parsedMaximum);
    setCount((previousCount) =>
      Math.min(parsedMaximum, Math.max(parsedMinimum, previousCount)),
    );
    setLimitsError("");
    setSettingsMessage(`Limits updated to ${parsedMinimum}–${parsedMaximum}.`);
    showToast("success", `Limits updated to ${parsedMinimum}–${parsedMaximum}.`);
  };

  const clearHistory = () => {
    setHistory([]);
    showToast("success", "Activity history cleared.");
  };

  return {
    count,
    step,
    minimum,
    maximum,
    initialValue,
    initialInput,
    stepInput,
    minimumInput,
    maximumInput,
    initialError,
    stepError,
    limitsError,
    settingsMessage,
    history,
    statistics,
    chartData,
    toast,
    closeToast,
    increment,
    decrement,
    reset,
    handleInitialValueChange,
    handleStepChange,
    handleMinimumChange,
    handleMaximumChange,
    applyInitialValue,
    applyStep,
    applyLimits,
    clearHistory,
  };
}

export default useCounter;
