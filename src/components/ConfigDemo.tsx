import { useMemo, useState } from "react";
import { mergeDemo } from "@site/src/utils/configDemo";

export default function ConfigDemo() {
  const [production, setProduction] = useState(true);
  const [environment, setEnvironment] = useState(true);
  const result = useMemo(
    () => mergeDemo(production, environment),
    [production, environment],
  );

  return (
    <div
      className="demoShell"
      aria-label="Educational configuration merge simulation"
    >
      <div className="demoHeader">
        <div>
          <span className="eyebrow">Educational simulation</span>
          <h3>See every value take shape</h3>
        </div>
        <div className="demoToggles">
          <label>
            <input
              type="checkbox"
              checked={production}
              onChange={(event) => setProduction(event.target.checked)}
            />{" "}
            Production layer
          </label>
          <label>
            <input
              type="checkbox"
              checked={environment}
              onChange={(event) => setEnvironment(event.target.checked)}
            />{" "}
            Environment override
          </label>
        </div>
      </div>
      <div className="demoGrid">
        <pre aria-label="Default YAML">
          <code>{`server:
  host: 127.0.0.1
  port: 8080
log:
  level: info`}</code>
        </pre>
        <div className="flowArrow" aria-hidden="true">
          -&gt;
        </div>
        <div className="resultPanel">
          <p className="codeLabel">Final configuration</p>
          {(["host", "port", "log"] as const).map((key) => (
            <div className="resultRow" key={key}>
              <code>
                {key}: {String(result[key])}
              </code>
              <span>{result.origins[key]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
