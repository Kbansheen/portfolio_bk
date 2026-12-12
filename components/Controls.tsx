"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Check, Copy, Menu, Moon, Sun, X } from "lucide-react";
import { animate, inView } from "motion";
import { basePath, metrics, profile } from "@/content/portfolio";

const sections = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Research",
  "Contact",
];
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function update() {
      const items = sections.map((name) =>
        document.getElementById(name.toLowerCase()),
      );
      let current =
        path === "/" ? "Home" : path.startsWith("/work/") ? "Projects" : "";
      items.forEach((el, i) => {
        if (el && el.offsetHeight && el.getBoundingClientRect().top <= 145)
          current = sections[i];
      });
      if (
        items[5] &&
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 5
      )
        current = "Contact";
      setActive(current);
    }
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [path]);
  function toggle() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {}
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Link
          href="/#home"
          className="logo"
          aria-label="BK. Bansheen Kaur home"
          onClick={() => setOpen(false)}
        >
          BK<span>.</span>
        </Link>
        <button
          className="mobile icon"
          ref={menu}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? "open" : ""}>
          {sections.map((label) => (
            <Link
              key={label}
              href={"/#" + label.toLowerCase()}
              aria-current={label === active ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 sm:gap-6">
          <button
            aria-label="Switch colour theme"
            onClick={toggle}
            className="icon"
          >
            <Sun className="sun" />
            <Moon className="moon" />
          </button>
          <a
            className="outlineBtn"
            href={profile.resume}
            target="_blank"
            rel="noopener"
          >
            Résumé <ArrowUpRight />
          </a>
        </div>
      </div>
    </header>
  );
}
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState("");
  return (
    <span>
      <button
        className="textLink"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            setStatus("Copied");
          } catch {
            setStatus("Select and copy below");
          }
          setTimeout(() => setStatus(""), 5000);
        }}
      >
        {status === "Copied" ? <Check /> : <Copy />}
        <span aria-live="polite">{status || label}</span>
      </button>
      {status.startsWith("Select") && (
        <textarea
          readOnly
          aria-label={label}
          onFocus={(e) => e.target.select()}
          value={value}
        />
      )}
    </span>
  );
}
export function Network() {
  return (
    <div
      className="network"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--dx",
          ((e.clientX - r.left) / r.width - 0.5) * 22 + "px",
        );
        e.currentTarget.style.setProperty(
          "--dy",
          ((e.clientY - r.top) / r.height - 0.5) * 22 + "px",
        );
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--dx");
        e.currentTarget.style.removeProperty("--dy");
      }}
    >
      <Image
        src={basePath + "/network.webp"}
        alt=""
        width={1280}
        height={1230}
        sizes="(max-width: 760px) 85vw, (max-width: 1440px) 44vw, 624px"
        loading="eager"
        fetchPriority="high"
      />
      {["Retrieval", "Governance", "Trust"].map((name, i) => (
        <Link
          prefetch={false}
          key={name}
          href={"/work/" + ["pdf-analyser", "knowledge", "zero-trust"][i]}
        >
          {name}
        </Link>
      ))}
    </div>
  );
}
export function Impact() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const stops: (() => void)[] = [];
    const unwatch = inView(ref.current, (el) => {
      el.querySelectorAll("strong").forEach((node, i) => {
        const n = metrics[i].value;
        const animation = animate(0, n, {
          duration: 0.85,
          delay: i * 0.07,
          ease: "easeOut",
          onUpdate: (v) => {
            node.textContent = v.toFixed(Number.isInteger(n) ? 0 : 2);
          },
        });
        stops.push(() => animation.stop());
      });
    });
    return () => {
      unwatch();
      stops.forEach((stop) => stop());
    };
  }, []);
  return (
    <div className="impact" ref={ref}>
      {metrics.map((m) => (
        <div key={m.label}>
          <div className="eyebrow">{m.source}</div>
          <div className="number" aria-hidden>
            {m.approx ? "≈" : ""}
            <strong>{m.value}</strong>%
          </div>
          <span className="sr-only">
            {m.approx ? "Approximately " : ""}
            {m.value}%{" "}
          </span>
          {m.label}
        </div>
      ))}
    </div>
  );
}
