"use client";

import { useMemo, useState, useEffect } from "react";

const routes = [
  { name: "Woodstock loop", steps: 1800 },
  { name: "Brookfield loop", steps: 1300 },
  { name: "Concord loop", steps: 900 },
];

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function Home() {
 const [walks, setWalks] = useState<any[]>(() => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("walks");
    return saved ? JSON.parse(saved) : [];
  }
  return [];
});
  const [routeName, setRouteName] = useState(routes[0].name);
  const [date, setDate] = useState(todayISO());
  useEffect(() => {
  localStorage.setItem("walks", JSON.stringify(walks));
}, [walks]);

  const selectedRoute = routes.find((r) => r.name === routeName)!;

  const totalSteps = useMemo(
    () => walks.reduce((sum, walk) => sum + walk.steps, 0),
    [walks]
  );

  function addWalk(steps = selectedRoute.steps, route = selectedRoute.name) {
  setWalks([
    {
      id: Date.now(),
      route,
      steps,
      date,
    },
    ...walks,
  ]);
}
 function clearAll() {
  if (confirm("Are you sure you want to delete all walks?")) {
    setWalks([]);
  }
}
  return (
    <main style={{ padding: 24, fontFamily: "Arial", maxWidth: 700, margin: "0 auto" }}>
      <h1>Walking Loop Tracker</h1>

      <div
  style={{
    background: "#1e293b", // dark slate
    color: "white",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  }}
>
  <h2 style={{ fontSize: 24, marginBottom: 8 }}>
    Total Steps: {totalSteps.toLocaleString()}
  </h2>
  <p style={{ opacity: 0.8 }}>
    Estimated miles: {(totalSteps / 2200).toFixed(2)}
  </p>
</div>
<div style={{ display: "grid", gap: 12, marginBottom: 20 }}>
  <button
    onClick={() => addWalk(1800, "Woodstock loop")}
    style={{
      padding: 16,
      borderRadius: 12,
      background: "#2563eb",
      color: "white",
      border: "none",
      fontSize: 16,
      fontWeight: "bold",
      cursor: "pointer",
    }}
  >
    Woodstock +1800
  </button>

  <button
    onClick={() => addWalk(1300, "Brookfield loop")}
    style={{
      padding: 16,
      borderRadius: 12,
      background: "#16a34a",
      color: "white",
      border: "none",
      fontSize: 16,
      fontWeight: "bold",
      cursor: "pointer",
    }}
  >
    Brookfield +1300
  </button>

  <button
    onClick={() => addWalk(900, "Concord loop")}
    style={{
      padding: 16,
      borderRadius: 12,
      background: "#ca8a04",
      color: "white",
      border: "none",
      fontSize: 16,
      fontWeight: "bold",
      cursor: "pointer",
    }}
  >
    Concord +900
  </button>
</div>

      <div style={{ display: "grid", gap: 12, marginBottom: 20 }}>
        <label>
          Loop:
          <select
            value={routeName}
            onChange={(e) => setRouteName(e.target.value)}
            style={{ marginLeft: 10, padding: 8 }}
          >
            {routes.map((route) => (
              <option key={route.name} value={route.name}>
                {route.name} — {route.steps} steps
              </option>
            ))}
          </select>
        </label>

        <label>
          Date:
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ marginLeft: 10, padding: 8 }}
          />
        </label>

        <button
          onClick={() => addWalk()}
          style={{
            padding: 14,
            borderRadius: 12,
            border: "none",
            background: "black",
            color: "white",
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Add Walk
        </button>
      </div>
<button
  onClick={clearAll}
  style={{
    padding: 12,
    borderRadius: 10,
    background: "#dc2626",
    color: "white",
    border: "none",
    marginBottom: 16,
    cursor: "pointer",
    fontWeight: "bold",
  }}
>
  Clear All Walks
</button>
      <h2>Walk Log</h2>

      {walks.length === 0 ? (
        <p>No walks yet.</p>
      ) : (
        walks.map((walk) => (
          <div
            key={walk.id}
            style={{
              padding: 14,
              border: "1px solid #ddd",
              borderRadius: 12,
              marginBottom: 10,
            }}
          >
            <strong>{walk.route}</strong>
            <p>
              {walk.date} — {walk.steps.toLocaleString()} steps
            </p>
          </div>
        ))
      )}
    </main>
  );
}