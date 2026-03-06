import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { fetchFruitsByMonth, type Fruit } from "./api";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
] as const;

function App() {
  const initialMonth = useMemo(
    () => MONTHS[new Date().getMonth()],
    []
  );

  const [month, setMonth] = useState<string>(initialMonth);
  const [fruits, setFruits] = useState<Fruit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ac = new AbortController();

    fetchFruitsByMonth(month, ac.signal)
      .then((data) => {
        setFruits(data.fruits);
      })
      .catch((e: unknown) => {
        if (ac.signal.aborted) return;
        setError(e instanceof Error ? e.message : String(e));
      })
      .finally(() => {
        if (ac.signal.aborted) return;
        setLoading(false);
      });

    return () => ac.abort();
  }, [month]);

  return (
    <div className="app">
      <header className="header">
        <div className="titleBlock">
          <h1 className="title">Seasonal fruits</h1>
          <p className="subtitle">
            Pick a month to see fruits in season (sample dataset).
          </p>
        </div>

        <div className="controls">
          <label className="label" htmlFor="month">
            Month
          </label>
          <select
            id="month"
            className="select"
            value={month}
            onChange={(e) => {
              setError(null);
              setLoading(true);
              setMonth(e.target.value);
            }}
          >
            {MONTHS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main className="main">
        {error ? (
          <div className="state error">
            <div className="stateTitle">Couldn’t load fruits</div>
            <div className="stateBody">{error}</div>
          </div>
        ) : loading ? (
          <div className="state">
            <div className="stateTitle">Loading…</div>
            <div className="stateBody">Fetching fruits for {month}.</div>
          </div>
        ) : fruits.length === 0 ? (
          <div className="state">
            <div className="stateTitle">No fruits found</div>
            <div className="stateBody">Try a different month.</div>
          </div>
        ) : (
          <section className="grid" aria-label={`Fruits for ${month}`}>
            {fruits.map((fruit) => (
              <article key={fruit.id} className="card">
                <img
                  className="image"
                  src={fruit.imageUrl}
                  alt={fruit.name}
                  loading="lazy"
                />
                <div className="name">{fruit.name}</div>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
