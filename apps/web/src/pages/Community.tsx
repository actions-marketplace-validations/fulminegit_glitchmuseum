import { Instrument } from "../components/Instrument";
import { useState } from "react";
import { ArrowUpRight, GitPullRequest, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { CopyCode } from "../components/CopyCode";

const repo = "https://github.com/fulminegit/glitchmuseum";
// Reviewed public snapshot. Recheck availability and attribution before refreshing.
const issues = [
  [
    13,
    "Split a trace without losing a tool receipt",
    "Docs",
    "JSONL",
    "Easy",
    "1–2 h",
  ],
  [17, "Migrate a pinned exhibit revision", "Docs", "CLI", "Easy", "1–2 h"],
  [
    14,
    "Show when tool success differs from task success",
    "Examples",
    "JSON",
    "Easy",
    "2–3 h",
  ],
  [
    10,
    "Document Codex session compatibility",
    "Docs",
    "TypeScript",
    "Easy",
    "2–4 h",
  ],
  [35, "Diagnose Python bridge startup", "Docs", "Python", "Medium", "2–4 h"],
  [
    8,
    "Make a runnable JUnit workflow example",
    "Examples",
    "Actions",
    "Medium",
    "3–5 h",
  ],
  [12, "Filter replay by critical events", "Web", "React", "Medium", "3–5 h"],
  [
    16,
    "Add an accessible fixture preview",
    "Web",
    "Accessibility",
    "Medium",
    "3–5 h",
  ],
  [11, "Add per-event assertions", "Web", "TypeScript", "Medium", "4–6 h"],
  [
    5,
    "Distinguish duplicate IDs from ordering errors",
    "Core",
    "TypeScript",
    "Medium",
    "2–4 h",
  ],
] as const;
const contributors = [
  ["delina-ux", [31]],
  ["friedman-max", [36]],
  ["hub-mayank", [7]],
  ["KeyToCoding", [33]],
  ["MarioZhang420", [6]],
  ["NginxL", [32]],
  ["omarelshamy25x", [18, 19]],
] as const;
export default function Community() {
  const [filter, set] = useState("All");
  const matches = issues.filter(
    (issue) => filter === "All" || issue[2] === filter,
  );
  return (
    <section className="shell inner-page community">
      <Instrument kind="community" />
      <p className="eyebrow">
        <Users size={16} /> Community
      </p>
      <h1>Contribute to GlitchMuseum</h1>
      <p className="page-intro">
        Start with a small change you can verify. A clearer example or a better
        keyboard interaction helps the next developer reproduce a failure.
      </p>
      <div className="actions">
        <a
          className="button primary"
          href={repo + "/issues?q=is%3Aissue+is%3Aopen+no%3Aassignee"}
        >
          Check unassigned issues <ArrowUpRight size={16} />
        </a>
        <a className="button subtle" href={repo + "/blob/main/CONTRIBUTING.md"}>
          Read the contribution guide
        </a>
      </div>
      <div className="community-split">
        <section>
          <h2>Find a first task</h2>
          <p>
            Open on 12 December 2026. Difficulty and time are estimates. Check
            assignments and linked PRs on GitHub before starting.
          </p>
          <div className="actions" role="group" aria-label="Filter issues">
            {["All", "Docs", "Examples", "Web", "Core"].map((label) => (
              <button
                type="button"
                className="filter-chip"
                key={label}
                aria-pressed={label === filter}
                onClick={() => set(label)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="muted-note" role="status">
            {matches.length} {matches.length === 1 ? "issue" : "issues"} in this
            snapshot
          </p>
          <ul className="issue-list">
            {matches.map(([id, title, area, skill, level, time]) => (
              <li key={id}>
                <a href={repo + "/issues/" + id}>
                  <code>#{id}</code>
                  <span>
                    {title}
                    <small>
                      {area} / {skill} · {level} · {time}
                    </small>
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              </li>
            ))}
          </ul>
        </section>
        <aside>
          <h2>From fork to first PR</h2>
          <ol>
            <li>
              <a className="text-link" href={repo + "/fork"}>
                Fork the repository
              </a>{" "}
              and clone your fork. Pick Node 24 or 26.
            </li>
            <li>
              Create a topic branch and start the site.
              <CopyCode
                label="From your clone"
                code={
                  "git switch -c my-first-change\nnpm ci --ignore-scripts\nnpm run build\nnpm run dev"
                }
              />
            </li>
            <li>
              Make one focused change. Use synthetic data, remove secrets and
              add a test. Install Chromium with{" "}
              <code>npx playwright install chromium</code> if needed.
            </li>
            <li>
              Run <code>npm run check</code>. Review your diff, commit and push
              your branch.
            </li>
            <li>
              <a href={repo + "/compare"} className="text-link">
                Open a pull request
              </a>{" "}
              against main. Link the issue, show the result and list the checks
              you ran.
            </li>
          </ol>
          <h3>Contribute an exhibit</h3>
          <p>
            Request a stable ID. Pair an anonymized failure with a correction
            and document its source, permission, license and limits.
          </p>
          <div className="actions">
            <Link className="text-link" to="/builder">
              Create an exhibit in Studio
            </Link>
            <a
              className="text-link"
              href={repo + "/blob/main/docs/ADD-AN-EXHIBIT.md"}
            >
              Exhibit guide
            </a>
          </div>
        </aside>
      </div>
      <section className="credits">
        <h2>
          <GitPullRequest size={23} /> Community contributions
        </h2>
        <p>
          Seven external authors contributed these eight merged pull requests
          through{" "}
          <a className="text-link" href={repo + "/pull/39"}>
            #39
          </a>
          . Thank you for the work.
        </p>
        <ul>
          {contributors.map(([name, ids]) => (
            <li key={name}>
              {name}{" "}
              {ids.map((id) => (
                <a className="text-link" href={repo + "/pull/" + id} key={id}>
                  #{id}
                </a>
              ))}
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
