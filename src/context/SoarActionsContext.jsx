import { createContext, useContext, useMemo, useState } from "react";

const SoarActionsContext = createContext(null);

export function SoarActionsProvider({ children }) {
  const [manualActions, setManualActions] = useState([]);

  const addManualAction = (action) => {
    const id =
      action.id ||
      (typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString());

    const entry = {
      ...action,
      id,
      timestamp: action.timestamp || Date.now() / 1000,
    };

    setManualActions((prev) => [entry, ...prev].slice(0, 100));
  };

  const getActionsForEvidence = (evidenceId) =>
    manualActions.filter((a) => a.evidenceId === evidenceId);

  const value = useMemo(
    () => ({
      manualActions,
      addManualAction,
      getActionsForEvidence,
    }),
    [manualActions]
  );

  return (
    <SoarActionsContext.Provider value={value}>
      {children}
    </SoarActionsContext.Provider>
  );
}

export function useSoarActions() {
  const ctx = useContext(SoarActionsContext);
  if (!ctx) {
    throw new Error("useSoarActions must be used inside <SoarActionsProvider>");
  }
  return ctx;
}
