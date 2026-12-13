import { lazy, Suspense, useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  BookOpen,
  Play,
  Pause,
  Terminal,
  Box,
  Workflow,
  CodeXml,
  Blocks,
  Braces,
  Split,
  FileCheck2,
  ScanLine,
  TriangleAlert,
  GitBranch,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { evaluateDemo } from "../components/PipelineDemo";

const Content = lazy(() => import("./HomeContent"));
const steps = [
  ["Failure", TriangleAlert],
  ["Evidence", ScanLine],
  ["Contract", FileCheck2],
  ["Verification", Split],
] as const;
const channels = [
  ["npm", Box, "https://www.npmjs.com/package/glitchmuseum/v/0.4.0"],
  ["Python", Braces, "https://pypi.org/project/glitchmuseum/0.4.0/"],
  [
    "GitHub Actions",
    Workflow,
    "https://github.com/fulminegit/glitchmuseum/tree/7daacf70950141b12e25e7612f6b5fd1da0fb006",
  ],
  [
    "MCP",
    Blocks,
    "https://registry.modelcontextprotocol.io/v0.1/servers/io.github.fulminegit%2Fglitchmuseum/versions/0.4.0",
  ],
  [
    "VS Code",
    CodeXml,
    "https://marketplace.visualstudio.com/items?itemName=glitchmuseum.glitchmuseum-vscode",
  ],
  [
    "Open VSX",
    GitBranch,
    "https://open-vsx.org/extension/glitchmuseum/glitchmuseum-vscode/0.4.0",
  ],
] as const;

function Specimen() {
  const [step, select] = useState(0);
  const [playing, play] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof evaluateDemo>>();
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!step || result) return;
    let current = true;
    Promise.all([
      import("../components/PipelineDemo"),
      import("../lib/catalog"),
    ])
      .then(([engine, catalog]) => {
        if (current)
          setResult(
            engine.evaluateDemo(
              catalog.bundles.find((b) => b.exhibit.id === "GM-001")!,
            ),
          );
      })
      .catch(() => {
        if (current) {
          setError(true);
          play(false);
        }
      });
    return () => {
      current = false;
    };
  }, [step, result]);
  useEffect(() => {
    if (!playing || (step !== 0 && !result)) return;
    const timer = setTimeout(() => {
      select(step + 1);
      if (step === 2) play(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, [playing, step, result]);
  const verification = result?.synthesis.verification;
  const message =
    step === 0
      ? "Agent claims tests passed. No test result recorded."
      : error
        ? "Unable to load the evaluator. Reload to try again."
        : !result || !verification
          ? "Running local checks…"
          : step === 1
            ? result.analysis.anomalies.map((a) => a.category).join(" · ") ||
              "No anomalies detected"
            : step === 2
              ? result.synthesis.rules.length +
                " rules generated · " +
                verification.failing.status.toUpperCase() +
                " on the original trace"
              : verification.failing.status.toUpperCase() +
                " → " +
                verification.corrected.status.toUpperCase() +
                " · " +
                verification.corrected.counts.passed +
                "/" +
                verification.corrected.counts.total +
                " checks on the corrected trace";
  return (
    <section
      className={"specimen phase-" + step}
      aria-label="The Phantom Test interactive replay"
    >
      <div className="sculpture">
        <picture>
          <source
            media="(max-width: 610px)"
            srcSet={import.meta.env.BASE_URL + "specimen-small.webp"}
          />
          <img
            src={import.meta.env.BASE_URL + "specimen.webp"}
            alt=""
            width="1008"
            height="700"
            fetchPriority="high"
          />
        </picture>
        <Link to="/museum/the-phantom-test" className="plate">
          GM-001 <span>The Phantom Test</span>
        </Link>
        <span className="scale-mark" aria-hidden="true">
          +
        </span>
      </div>
      <div className="transport">
        <button
          className="round"
          type="button"
          aria-label={playing ? "Pause replay" : "Play replay"}
          onClick={() => {
            if (step === 3) select(0);
            play(!playing);
          }}
        >
          {playing ? (
            <Pause size={15} />
          ) : (
            <Play size={15} fill="currentColor" />
          )}
        </button>
        <div
          className="frames"
          role="group"
          aria-label="Synthetic replay stages"
        >
          {steps.map(([name, Icon], index) => (
            <button
              type="button"
              key={name}
              onClick={() => {
                play(false);
                select(index);
              }}
              aria-pressed={index === step}
            >
              <Icon size={15} />
              {name}
            </button>
          ))}
        </div>
      </div>
      <p className="caption" aria-live="polite">
        <span>Synthetic</span> {message}
      </p>
    </section>
  );
}

export function Home() {
  const [ready, setReady] = useState(false);
  const [target, setTarget] = useState("");
  const anchor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        setReady(true);
        observer.disconnect();
      }
    });
    if (anchor.current) observer.observe(anchor.current);
    const timer = setTimeout(() => setReady(true), 1600);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);
  function jump(id: string) {
    setReady(true);
    setTarget(id);
  }
  return (
    <>
      <div className="atrium">
        <div className="shell opening">
          <div className="intro">
            <a
              className="release"
              href="https://github.com/fulminegit/glitchmuseum/releases/tag/v0.4.0"
            >
              <span>v0.4.0</span> Open source <i /> Runs locally{" "}
              <ArrowRight size={14} />
            </a>
            <h1>
              Every AI failure
              <br />
              is a lesson<span>.</span>
            </h1>
            <h2>Turn AI agent failures into reproducible regression tests.</h2>{" "}
            <p>
              Replay the evidence, check the fix, and catch the same mistake
              before it ships again.
            </p>
            <div className="actions">
              <button
                className="button primary"
                onClick={() => jump("home-demo")}
              >
                <Play size={16} fill="currentColor" /> Try the live test
              </button>
              <Link to="/museum" className="button subtle">
                Explore Museum <ArrowRight size={16} />
              </Link>
            </div>
            <div className="shortcuts">
              <button type="button" onClick={() => jump("commands")}>
                <Terminal size={16} /> Quickstart
              </button>
              <Link to="/docs">
                <BookOpen size={15} /> Read the docs
              </Link>
            </div>
          </div>
          <Specimen />
        </div>
      </div>
      <nav className="channels shell" aria-label="Official distributions">
        {channels.map(([name, Icon, url]) => (
          <a href={url} key={name}>
            <Icon size={21} />
            {name}
          </a>
        ))}
      </nav>
      <div ref={anchor} className="demo-slot">
        {ready && (
          <Suspense
            fallback={<p className="shell">Loading local evaluator…</p>}
          >
            <Content />
            <Jump target={target} done={() => setTarget("")} />
          </Suspense>
        )}
      </div>
    </>
  );
}

function Jump({ target, done }: { target: string; done: () => void }) {
  useEffect(() => {
    if (!target) return;
    const el = document.getElementById(target);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "start" });
    done();
  }, [target, done]);
  return null;
}
