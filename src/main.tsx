import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import ExpenseContextProvider from "./context/ExpenseContextProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ExpenseContextProvider>
      <App />
    </ExpenseContextProvider>
  </StrictMode>,
);
