"use client";
import { useState } from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  YAxis,
  ReferenceLine,
  ReferenceDot,
  XAxis,
  ResponsiveContainer,
} from "recharts";
import { ArrowLeft, ArrowRight } from "lucide-react";
// Illustrative sequence only. Do not use these values in the study results.
const data = [
  0.88, 0.91, 0.93, 0.78, 0.8, 0.84, 0.6, 0.46, 0.51, 0.56, 0.62, 0.66, 0.69,
  0.73, 0.76, 0.79, 0.82,
].map((score, i) => ({ event: i + 1, score }));
export default function Trust() {
  const [index, select] = useState(7);
  const { score, event } = data[index];
  const falling = score < data[index - 1]?.score;
  return (
    <section className="chart" aria-label="Illustrative trust score explorer">
      <div className="eyebrow">Illustrative data · 17 events</div>
      <h2>Trust after sign-in</h2>
      <div aria-hidden className="plot">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <LineChart
            data={data}
            margin={{ top: 12, right: 14, bottom: 10, left: 0 }}
            accessibilityLayer={false}
          >
            <CartesianGrid stroke="var(--rule)" vertical={false} />
            <YAxis
              width={40}
              domain={[0, 1]}
              tick={{ fill: "var(--mut)", fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <XAxis
              dataKey="event"
              ticks={[1, 4, 8, 12, 17]}
              tick={{ fill: "var(--mut)", fontSize: 12 }}
              tickLine={false}
            />
            <Line
              type="linear"
              dataKey="score"
              stroke="var(--mint)"
              strokeWidth={3}
              isAnimationActive={false}
              dot={{ fill: "var(--mint)", r: 3 }}
            />
            <ReferenceLine
              x={event}
              stroke="var(--accent)"
              strokeDasharray="4 4"
            />
            <ReferenceDot
              x={event}
              y={score}
              r={7}
              fill="var(--bg)"
              stroke="var(--accent)"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 items-center">
        <button
          className="icon"
          aria-label="Previous event"
          disabled={!index}
          onClick={() => select(index - 1)}
        >
          <ArrowLeft />
        </button>
        <input
          aria-label="Select event"
          type="range"
          min={1}
          max={17}
          value={event}
          onChange={(e) => select(+e.target.value - 1)}
        />
        <button
          className="icon"
          aria-label="Next event"
          disabled={index === 16}
          onClick={() => select(index + 1)}
        >
          <ArrowRight />
        </button>
      </div>
      <p aria-live="polite">
        <b>
          Event {event} · {score.toFixed(2)}
        </b>{" "}
        —{" "}
        {falling
          ? "An unusual action lowers trust."
          : index < 3
            ? "Routine activity establishes trust."
            : "Routine activity gradually restores trust."}
      </p>
      <details>
        <summary>View example values</summary>
        <table>
          <caption>
            Illustrative scores, separate from the simulation results
          </caption>
          <thead>
            <tr>
              <th>Event</th>
              <th>Trust score</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.event}>
                <td>{d.event}</td>
                <td>{d.score.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
