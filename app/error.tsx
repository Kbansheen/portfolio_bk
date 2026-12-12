"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="blockPage">
      <h1>Something went wrong.</h1>
      <button className="primary" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
