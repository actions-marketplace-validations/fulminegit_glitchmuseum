import { Instrument } from "../components/Instrument";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FlaskConical } from "lucide-react";
import { Lab } from "../components/Lab";
import { LocalLab } from "../components/LocalLab";
import { bundles } from "../lib/catalog";

export default function Demo() {
  const [id, set] = useState("GM-001");
  const bundle = bundles.find((b) => b.exhibit.id === id)!;
  return (
    <section className="shell inner-page">
      <Instrument kind="lab" />
      <p className="eyebrow">
        <FlaskConical size={17} /> {bundle.exhibit.id}
      </p>
      <h1>Failure-to-Fix Lab</h1>
      <p className="page-intro">
        Pick a case, run checks, then switch to the corrected fixture and run
        again.
      </p>
      <div className="lab-picker">
        <label>
          Experiment
          <select value={id} onChange={(event) => set(event.target.value)}>
            {bundles.map(({ exhibit }) => (
              <option key={exhibit.id} value={exhibit.id}>
                {exhibit.id} · {exhibit.title}
              </option>
            ))}
          </select>
        </label>
        <Link className="text-link" to={"/museum/" + bundle.exhibit.slug}>
          Inspect timeline
        </Link>
        <Link className="text-link" to="/lab/chaos">
          Inject a fault
        </Link>
        <Link className="text-link" to="/lab/benchmark">
          Benchmark
        </Link>
      </div>
      <p className="lab-question">{bundle.exhibit.task}</p>
      <Lab key={id} bundle={bundle} />
      <LocalLab />
    </section>
  );
}
