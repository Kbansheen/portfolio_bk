import Link from "next/link";
export default function Missing() {
  return (
    <div className="blockPage">
      <div className="eyebrow">404</div>
      <h1>Page not found</h1>
      <Link href="/" className="primary">
        Return home
      </Link>
    </div>
  );
}
