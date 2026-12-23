import React, { useState } from "react";
import { breakEven, liveCase, tryPrice } from "./data/liveCase";

const STEPS = ["The question", "Investigate", "Decide", "How it's built"];
const percent = (value, digits = 0) => `${(value * 100).toFixed(digits)}%`;
const signed = (value, digits = 0) => `${value >= 0 ? "+" : "−"}${percent(Math.abs(value), digits)}`;
const money = (value) => {
  const size = Math.abs(value);
  return `${value < 0 ? "−" : ""}$${size >= 1e6 ? `${(size / 1e6).toFixed(2)}M` : `${Math.round(size / 1000)}K`}`;
};

const CAUSES = [
  { id: "demand", label: "Fewer customers", reply: `No. Bookings went up, from ${liveCase.bookings.before} to ${liveCase.bookings.now}.` },
  { id: "region", label: "One weak region", reply: "No. Look at Tours by region: the margin rate fell in all six." },
  { id: "cost", label: "Costs rose faster than prices", right: true, reply: `Yes. Trip costs rose ${percent(liveCase.cost.growth)} while sales rose ${percent(liveCase.sales.growth)}. That gap is worth about ${money(liveCase.missing)} in six months.` },
];

function RateChart({ view }) {
  const [active, setActive] = useState(null);
  const top = 0.3;
  const [before, now] = liveCase.years;
  return (
    <div className="case-chart">
      <div className="case-legend"><span className="is-before">{before}</span><span className="is-now">{now}</span><small>Gross margin rate, January–June</small></div>
      <table>
        <caption className="sr-only">{view.label}: gross margin rate, January to June</caption>
        <thead className="sr-only"><tr><th scope="col">Name</th><th scope="col">{before} and {now}</th><th scope="col">Change in points</th></tr></thead>
        <tbody>
          {view.rows.map((row) => {
            const change = (row.now - row.before) * 100;
            return (
              <tr key={row.name} className={active === row.name ? "is-active" : ""} onPointerEnter={() => setActive(row.name)} onPointerLeave={() => setActive(null)}>
                <th scope="row">{row.name}</th>
                <td className="case-bars">
                  <span className="case-bar is-before" style={{ width: `${(row.before / top) * 82}%` }}><i>{percent(row.before, 1)}</i></span>
                  <span className="case-bar is-now" style={{ width: `${(row.now / top) * 82}%` }}><i>{percent(row.now, 1)}</i></span>
                </td>
                <td className="case-change">{Math.abs(change) < 0.05 ? "No change" : `${change > 0 ? "▲" : "▼"} ${Math.abs(change).toFixed(1)} pts`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Question({ next }) {
  const { sales, margin, rate } = liveCase;
  return (
    <>
      <h3>Sales are up {percent(sales.growth)}. Why is margin up only {percent(margin.growth)}?</h3>
      <p className="tower-text">You run Tours, the biggest line at Meridian, a made-up travel company. It is the end of June 2026 and the numbers don't add up. Can you find out why?</p>
      <dl className="tower-metrics case-facts">
        <div><dt>Sales, Jan–Jun ({signed(sales.growth)})</dt><dd>{money(sales.now)}</dd></div>
        <div><dt>Gross margin ({signed(margin.growth)})</dt><dd>{money(margin.now)}</dd></div>
        <div><dt>Margin rate, was {percent(rate.before, 1)}</dt><dd>{percent(rate.now, 1)}</dd></div>
      </dl>
      <button type="button" className="tower-cta" onClick={next}>Investigate <span aria-hidden="true">→</span></button>
    </>
  );
}

function Investigate({ viewId, setViewId, cause, setCause, next }) {
  const view = liveCase.views.find((item) => item.id === viewId);
  const answer = CAUSES.find((item) => item.id === cause);
  return (
    <>
      <h3>Where did the margin go?</h3>
      <div className="case-switch" role="group" aria-label="Look at the figures">
        {liveCase.views.map((item) => <button type="button" key={item.id} aria-pressed={item.id === viewId} onClick={() => setViewId(item.id)}>{item.label}</button>)}
      </div>
      <RateChart view={view} />
      <p className="case-note">{view.note}</p>
      <p className="case-ask">So what is the cause?</p>
      <div className="case-options" role="group" aria-label="Choose the cause">
        {CAUSES.map((item) => <button type="button" key={item.id} aria-pressed={item.id === cause} onClick={() => setCause(item.id)}>{item.label}</button>)}
      </div>
      <p className={`case-reply${answer?.right ? " is-right" : ""}`} role="status">{answer ? `${answer.right ? "✓ " : "✕ "}${answer.reply}` : ""}</p>
      {answer?.right && <button type="button" className="tower-cta" onClick={next}>Decide what to do <span aria-hidden="true">→</span></button>}
    </>
  );
}

function Decide({ price, setPrice, lost, setLost, next }) {
  const result = tryPrice(price / 100, lost / 100);
  const limit = breakEven(price / 100);
  return (
    <>
      <h3>Would you raise prices again?</h3>
      <p className="tower-text">Prices already went up 6% in March 2026. Try another rise, and guess how many bookings it would cost you.</p>
      <div className="case-sliders">
        <label>Raise prices by <strong>{price}%</strong><input type="range" min="0" max="10" value={price} onChange={(event) => setPrice(Number(event.target.value))} /></label>
        <label>Bookings lost <strong>{lost}%</strong><input type="range" min="0" max="30" value={lost} onChange={(event) => setLost(Number(event.target.value))} /></label>
      </div>
      <dl className="tower-metrics case-facts" aria-live="polite">
        <div><dt>Gross margin over six months</dt><dd>{money(result.margin)}</dd></div>
        <div><dt>Change from today</dt><dd>{Math.round(result.change / 1000) === 0 ? "$0K" : `${result.change > 0 ? "▲ " : "▼ "}${money(Math.abs(result.change))}`}</dd></div>
        <div><dt>Margin rate, now {percent(liveCase.rate.now, 1)}</dt><dd>{percent(result.rate, 1)}</dd></div>
      </dl>
      <p className="case-note">{price > 0 ? `A ${price}% rise pays for itself as long as you lose fewer than ${percent(limit)} of bookings.` : "Move the first slider to test a price rise."} This simple model keeps the cost of each trip the same.</p>
      <button type="button" className="tower-cta" onClick={next}>See how it's built <span aria-hidden="true">→</span></button>
    </>
  );
}

function Built({ openCase }) {
  return (
    <>
      <h3>The work behind that number</h3>
      <p className="tower-text">Margin is counted when the trip starts, not when it is booked, and cancelled trips are left out. This is the measure from the Power BI model:</p>
      <pre className="case-code" tabIndex={0} aria-label="DAX measure"><code>{`Gross Margin (Travelled) =
CALCULATE (
    [Gross Margin],
    USERELATIONSHIP ( Fact_Performance[Travel_Date], Dim_Date[Date] ),
    KEEPFILTERS ( Dim_Date[Is_Past] = TRUE () )
)`}</code></pre>
      <ul className="tower-list">
        <li><strong>Model:</strong> one star schema, with booking and travel dates sharing a single calendar.</li>
        <li><strong>Check:</strong> the Tours totals here match a separate calculation in Python.</li>
        <li><strong>Data:</strong> made up for this rebuild. This page shows saved figures, not a live connection.</li>
      </ul>
      <button type="button" className="tower-cta" onClick={openCase}>Read the full case study <span aria-hidden="true">↗</span></button>
    </>
  );
}

export default function LiveCase({ openCase }) {
  const [step, setStep] = useState(0);
  const [viewId, setViewId] = useState("line");
  const [cause, setCause] = useState(null);
  const [price, setPrice] = useState(3);
  const [lost, setLost] = useState(5);
  const next = () => setStep((value) => value + 1);
  return (
    <div className="case">
      <ol className="case-steps">
        {STEPS.map((name, index) => <li key={name}><button type="button" aria-current={index === step ? "step" : undefined} onClick={() => setStep(index)}><span>{index + 1}</span>{name}</button></li>)}
      </ol>
      {step === 0 && <Question next={next} />}
      {step === 1 && <Investigate viewId={viewId} setViewId={setViewId} cause={cause} setCause={setCause} next={next} />}
      {step === 2 && <Decide price={price} setPrice={setPrice} lost={lost} setLost={setLost} next={next} />}
      {step === 3 && <Built openCase={openCase} />}
    </div>
  );
}
