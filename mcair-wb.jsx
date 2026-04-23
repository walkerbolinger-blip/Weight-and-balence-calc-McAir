import { useState, useEffect } from "react";

const AIRCRAFT = {
  "Nav II": [
    { tail: "N2168D", emptyWeight: 1703.50, emptyCG: 41.03, emptyMoment: 69900.45 },
    { tail: "N225WS", emptyWeight: 1717.60, emptyCG: 40.84, emptyMoment: 70153.87 },
    { tail: "N315DM", emptyWeight: 1720.07, emptyCG: 41.52, emptyMoment: 71419.36 },
    { tail: "N533S",  emptyWeight: 1711.40, emptyCG: 41.01, emptyMoment: 70190.39 },
    { tail: "N998DW", emptyWeight: 1684.10, emptyCG: 41.65, emptyMoment: 70139.96 },
  ],
  "Nav III": [
    { tail: "N1132W",  emptyWeight: 1739.76, emptyCG: 41.64, emptyMoment: 72443.00 },
    { tail: "N1449C",  emptyWeight: 1739.80, emptyCG: 41.58, emptyMoment: 72344.14 },
    { tail: "N25CW",   emptyWeight: 1740.70, emptyCG: 41.68, emptyMoment: 72574.52 },
    { tail: "N406JA",  emptyWeight: 1757.30, emptyCG: 42.05, emptyMoment: 73894.42 },
    { tail: "N5290V",  emptyWeight: 1664.00, emptyCG: 40.65, emptyMoment: 67639.03 },
    { tail: "N530PS",  emptyWeight: 1740.60, emptyCG: 41.72, emptyMoment: 72619.79 },
    { tail: "N973HA",  emptyWeight: 1740.80, emptyCG: 41.99, emptyMoment: 73089.73 },
    { tail: "N522ND",  emptyWeight: 1699.11, emptyCG: 40.77, emptyMoment: 69280.14 },
    { tail: "N526ND",  emptyWeight: 1698.51, emptyCG: 40.77, emptyMoment: 69246.50 },
    { tail: "N537ND",  emptyWeight: 1706.90, emptyCG: 40.85, emptyMoment: 69728.00 },
    { tail: "N546ND",  emptyWeight: 1699.70, emptyCG: 40.76, emptyMoment: 69277.00 },
    { tail: "N547ND",  emptyWeight: 1699.70, emptyCG: 40.76, emptyMoment: 69278.00 },
    { tail: "N549ND",  emptyWeight: 1698.52, emptyCG: 40.79, emptyMoment: 69278.38 },
    { tail: "N561ND",  emptyWeight: 1703.22, emptyCG: 41.40, emptyMoment: 70510.44 },
    { tail: "N562ND",  emptyWeight: 1701.59, emptyCG: 41.45, emptyMoment: 70527.64 },
    { tail: "N48FF",   emptyWeight: 1724.90, emptyCG: 41.82, emptyMoment: 72136.00 },
    { tail: "N53FF",   emptyWeight: 1701.00, emptyCG: 40.99, emptyMoment: 69730.00 },
    { tail: "N57FF",   emptyWeight: 1724.90, emptyCG: 41.82, emptyMoment: 72136.00 },
    { tail: "N58FF",   emptyWeight: 1701.00, emptyCG: 40.99, emptyMoment: 69730.00 },
    { tail: "N75FF",   emptyWeight: 1720.90, emptyCG: 41.93, emptyMoment: 72156.00 },
    { tail: "N76FF",   emptyWeight: 1720.90, emptyCG: 41.93, emptyMoment: 72156.00 },
    { tail: "N79FF",   emptyWeight: 1704.50, emptyCG: 41.96, emptyMoment: 71524.00 },
    { tail: "N96FF",   emptyWeight: 1706.70, emptyCG: 42.00, emptyMoment: 71680.00 },
    { tail: "N97FF",   emptyWeight: 1706.70, emptyCG: 42.00, emptyMoment: 71680.00 },
    { tail: "N98FF",   emptyWeight: 1706.70, emptyCG: 42.00, emptyMoment: 71680.00 },
    { tail: "N120FM",  emptyWeight: 1693.50, emptyCG: 42.04, emptyMoment: 71201.00 },
    { tail: "N254SF",  emptyWeight: 1706.90, emptyCG: 42.05, emptyMoment: 71774.00 },
    { tail: "N256SF",  emptyWeight: 1706.90, emptyCG: 42.05, emptyMoment: 71774.00 },
    { tail: "N259SF",  emptyWeight: 1706.90, emptyCG: 42.05, emptyMoment: 71774.00 },
    { tail: "N263SF",  emptyWeight: 1706.90, emptyCG: 42.05, emptyMoment: 71774.00 },
    { tail: "N264SF",  emptyWeight: 1706.90, emptyCG: 42.05, emptyMoment: 71774.00 },
    { tail: "N265SF",  emptyWeight: 1706.90, emptyCG: 42.05, emptyMoment: 71774.00 },
    { tail: "N268FM",  emptyWeight: 1686.00, emptyCG: 41.07, emptyMoment: 69228.00 },
  ],
};

// C172S arms (inches)
const ARMS = {
  frontSeats: 37.00,
  fuel: 48.00,
  rearSeats: 73.00,
  baggage: 95.00,
};

const MAX_GROSS = 2550;
const MAX_FUEL_GAL = 53;
const FUEL_LBS_PER_GAL = 6.0;
// C172S CG envelope (approximate): forward limit 35.0", aft limit 47.3"
const CG_FWD_LIMIT = 35.0;
const CG_AFT_LIMIT = 47.3;

const allAircraft = Object.entries(AIRCRAFT).flatMap(([avionics, list]) =>
  list.map((ac) => ({ ...ac, avionics }))
);

export default function App() {
  const [selectedTail, setSelectedTail] = useState("");
  const [inputs, setInputs] = useState({
    pilot: "",
    frontPax: "",
    rearPax1: "",
    rearPax2: "",
    fuel: "",
    baggage: "",
  });
  const [result, setResult] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const aircraft = allAircraft.find((a) => a.tail === selectedTail);

  const filtered = allAircraft.filter((a) =>
    a.tail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function setInput(key, val) {
    setInputs((prev) => ({ ...prev, [key]: val }));
  }

  function calculate() {
    if (!aircraft) return;

    const pilot = parseFloat(inputs.pilot) || 0;
    const frontPax = parseFloat(inputs.frontPax) || 0;
    const rearPax1 = parseFloat(inputs.rearPax1) || 0;
    const rearPax2 = parseFloat(inputs.rearPax2) || 0;
    const fuelGal = parseFloat(inputs.fuel) || 0;
    const baggage = parseFloat(inputs.baggage) || 0;

    const fuelLbs = fuelGal * FUEL_LBS_PER_GAL;

    const rows = [
      { label: "Empty Aircraft", weight: aircraft.emptyWeight, arm: aircraft.emptyCG, moment: aircraft.emptyMoment },
      { label: "Pilot", weight: pilot, arm: ARMS.frontSeats, moment: pilot * ARMS.frontSeats },
      { label: "Front Passenger", weight: frontPax, arm: ARMS.frontSeats, moment: frontPax * ARMS.frontSeats },
      { label: "Rear Passenger 1", weight: rearPax1, arm: ARMS.rearSeats, moment: rearPax1 * ARMS.rearSeats },
      { label: "Rear Passenger 2", weight: rearPax2, arm: ARMS.rearSeats, moment: rearPax2 * ARMS.rearSeats },
      { label: `Fuel (${fuelGal} gal)`, weight: fuelLbs, arm: ARMS.fuel, moment: fuelLbs * ARMS.fuel },
      { label: "Baggage", weight: baggage, arm: ARMS.baggage, moment: baggage * ARMS.baggage },
    ];

    const totalWeight = rows.reduce((s, r) => s + r.weight, 0);
    const totalMoment = rows.reduce((s, r) => s + r.moment, 0);
    const cg = totalWeight > 0 ? totalMoment / totalWeight : 0;

    const overweight = totalWeight > MAX_GROSS;
    const cgFwd = cg < CG_FWD_LIMIT;
    const cgAft = cg > CG_AFT_LIMIT;
    const overFuel = fuelGal > MAX_FUEL_GAL;

    setResult({ rows, totalWeight, totalMoment, cg, overweight, cgFwd, cgAft, overFuel, fuelLbs });
  }

  const isGo = result && !result.overweight && !result.cgFwd && !result.cgAft && !result.overFuel;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0b0e13",
      fontFamily: "'DM Mono', monospace",
      color: "#e8e2d4",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Bebas+Neue&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0b0e13; }
        ::-webkit-scrollbar-thumb { background: #3a3f4a; border-radius: 2px; }

        .header-stripe {
          background: linear-gradient(90deg, #c8960c 0%, #e8b820 40%, #c8960c 100%);
          height: 4px;
        }
        .panel {
          background: #13171f;
          border: 1px solid #252b35;
          border-radius: 2px;
        }
        .label-text {
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #6b7280;
          margin-bottom: 4px;
        }
        input[type=number], input[type=text] {
          background: #0b0e13;
          border: 1px solid #252b35;
          color: #e8e2d4;
          font-family: 'DM Mono', monospace;
          font-size: 15px;
          padding: 10px 12px;
          width: 100%;
          border-radius: 2px;
          outline: none;
          transition: border-color 0.2s;
        }
        input[type=number]:focus, input[type=text]:focus {
          border-color: #c8960c;
        }
        input[type=number]::placeholder, input[type=text]::placeholder {
          color: #3a3f4a;
        }
        .calc-btn {
          background: #c8960c;
          color: #0b0e13;
          border: none;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 22px;
          letter-spacing: 0.1em;
          padding: 14px 0;
          width: 100%;
          border-radius: 2px;
          cursor: pointer;
          transition: background 0.15s, transform 0.1s;
        }
        .calc-btn:hover { background: #e8b820; }
        .calc-btn:active { transform: scale(0.99); }
        .calc-btn:disabled { background: #2a2f3a; color: #4a5060; cursor: not-allowed; }

        .go-banner {
          background: #0d2218;
          border: 1px solid #1a5c38;
          border-left: 4px solid #22c55e;
          border-radius: 2px;
          padding: 16px 20px;
        }
        .nogo-banner {
          background: #200b0b;
          border: 1px solid #5c1a1a;
          border-left: 4px solid #ef4444;
          border-radius: 2px;
          padding: 16px 20px;
        }
        .stat-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
          border-bottom: 1px solid #1a1f28;
        }
        .stat-row:last-child { border-bottom: none; }
        .stat-label { color: #6b7280; font-size: 12px; }
        .stat-val { font-size: 14px; font-weight: 500; }
        .warn { color: #f59e0b; }
        .good { color: #22c55e; }
        .bad { color: #ef4444; }

        .dropdown-list {
          position: absolute;
          top: 100%;
          left: 0; right: 0;
          background: #13171f;
          border: 1px solid #c8960c;
          border-top: none;
          border-radius: 0 0 2px 2px;
          z-index: 100;
          max-height: 220px;
          overflow-y: auto;
        }
        .dropdown-item {
          padding: 10px 14px;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          border-bottom: 1px solid #1a1f28;
          transition: background 0.1s;
        }
        .dropdown-item:hover { background: #1c2130; }
        .dropdown-item.selected { background: #1a2030; color: #c8960c; }
        .avionics-tag {
          font-size: 10px;
          color: #6b7280;
          background: #1c2130;
          padding: 2px 6px;
          border-radius: 2px;
        }

        .table-row {
          display: grid;
          grid-template-columns: 1fr 80px 70px 90px;
          gap: 4px;
          padding: 7px 10px;
          font-size: 12px;
          border-bottom: 1px solid #151a22;
        }
        .table-row.header {
          color: #6b7280;
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border-bottom: 1px solid #252b35;
        }
        .table-row.total {
          color: #e8e2d4;
          font-weight: 500;
          border-top: 1px solid #252b35;
          border-bottom: none;
          background: #0f1318;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.3s ease forwards; }

        .logo-text {
          font-family: 'Bebas Neue', sans-serif;
          letter-spacing: 0.06em;
        }
      `}</style>

      <div className="header-stripe" />

      <div style={{ maxWidth: 520, margin: "0 auto", padding: "28px 16px 60px" }}>
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 4 }}>
            <span className="logo-text" style={{ fontSize: 36, color: "#c8960c" }}>McAir</span>
            <span className="logo-text" style={{ fontSize: 20, color: "#6b7280" }}>Aviation</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="logo-text" style={{ fontSize: 26, color: "#e8e2d4" }}>Weight & Balance</span>
          </div>
          <div style={{ fontSize: 11, color: "#4a5060", marginTop: 4, letterSpacing: "0.08em" }}>
            CESSNA 172 · MAX GROSS 2,550 LBS
          </div>
        </div>

        {/* Aircraft Selector */}
        <div className="panel" style={{ padding: "16px", marginBottom: 16 }}>
          <div className="label-text">Select Aircraft</div>
          <div style={{ position: "relative" }}>
            <input
              type="text"
              placeholder="Search tail number..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setDropdownOpen(true); }}
              onFocus={() => setDropdownOpen(true)}
              onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
              style={{ borderColor: dropdownOpen ? "#c8960c" : selectedTail ? "#c8960c" : "#252b35" }}
            />
            {dropdownOpen && (
              <div className="dropdown-list">
                {filtered.map((ac) => (
                  <div
                    key={ac.tail}
                    className={`dropdown-item ${ac.tail === selectedTail ? "selected" : ""}`}
                    onMouseDown={() => {
                      setSelectedTail(ac.tail);
                      setSearchTerm(ac.tail);
                      setDropdownOpen(false);
                      setResult(null);
                    }}
                  >
                    <span>{ac.tail}</span>
                    <span className="avionics-tag">{ac.avionics}</span>
                  </div>
                ))}
                {filtered.length === 0 && (
                  <div style={{ padding: "12px 14px", color: "#4a5060", fontSize: 12 }}>No aircraft found</div>
                )}
              </div>
            )}
          </div>

          {aircraft && (
            <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[
                { label: "Empty Wt", val: aircraft.emptyWeight.toFixed(1) + " lbs" },
                { label: "Empty CG", val: aircraft.emptyCG.toFixed(2) + '"' },
                { label: "Avionics", val: aircraft.avionics },
              ].map(({ label, val }) => (
                <div key={label} style={{ background: "#0b0e13", padding: "8px 10px", borderRadius: 2, border: "1px solid #1a1f28" }}>
                  <div className="label-text" style={{ marginBottom: 2 }}>{label}</div>
                  <div style={{ fontSize: 13, color: "#c8960c" }}>{val}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Inputs */}
        <div className="panel" style={{ padding: "16px", marginBottom: 16 }}>
          <div style={{ marginBottom: 14, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b7280", borderBottom: "1px solid #1a1f28", paddingBottom: 8 }}>
            Load Inputs
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { key: "pilot", label: "Pilot (lbs)", placeholder: "e.g. 175", arm: 'Arm: 37"' },
              { key: "frontPax", label: "Front Passenger (lbs)", placeholder: "e.g. 150", arm: 'Arm: 37"' },
              { key: "rearPax1", label: "Rear Pax 1 (lbs)", placeholder: "e.g. 160", arm: 'Arm: 73"' },
              { key: "rearPax2", label: "Rear Pax 2 (lbs)", placeholder: "e.g. 0", arm: 'Arm: 73"' },
              { key: "baggage", label: "Baggage (lbs)", placeholder: "max 120 lbs", arm: 'Arm: 95"' },
            ].map(({ key, label, placeholder, arm }) => (
              <div key={key}>
                <div className="label-text">{label}</div>
                <input
                  type="number"
                  min="0"
                  placeholder={placeholder}
                  value={inputs[key]}
                  onChange={(e) => setInput(key, e.target.value)}
                />
                <div style={{ fontSize: 10, color: "#3a3f4a", marginTop: 3 }}>{arm}</div>
              </div>
            ))}

            <div>
              <div className="label-text">Fuel (gallons · max 53)</div>
              <input
                type="number"
                min="0"
                max="53"
                placeholder="e.g. 40"
                value={inputs.fuel}
                onChange={(e) => setInput("fuel", e.target.value)}
              />
              <div style={{ fontSize: 10, color: "#3a3f4a", marginTop: 3 }}>Arm: 48" · 6 lbs/gal</div>
            </div>
          </div>
        </div>

        {/* Calculate */}
        <button className="calc-btn" onClick={calculate} disabled={!aircraft}>
          {aircraft ? "Calculate Weight & Balance" : "Select an Aircraft First"}
        </button>

        {/* Results */}
        {result && (
          <div className="fade-up" style={{ marginTop: 20 }}>
            {/* Go / No-Go Banner */}
            <div className={isGo ? "go-banner" : "nogo-banner"} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 28, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em", color: isGo ? "#22c55e" : "#ef4444" }}>
                  {isGo ? "✓ GO" : "✗ NO-GO"}
                </span>
                <span style={{ fontSize: 12, color: "#9ca3af" }}>
                  {isGo
                    ? "Within all limits — cleared for flight"
                    : "Limits exceeded — do not depart"}
                </span>
              </div>
              {!isGo && (
                <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 4 }}>
                  {result.overweight && <div style={{ fontSize: 12, color: "#ef4444" }}>⚠ Exceeds max gross weight of 2,550 lbs</div>}
                  {result.overFuel && <div style={{ fontSize: 12, color: "#ef4444" }}>⚠ Fuel exceeds 53 gallon usable limit</div>}
                  {result.cgFwd && <div style={{ fontSize: 12, color: "#ef4444" }}>⚠ CG forward of {CG_FWD_LIMIT}" forward limit</div>}
                  {result.cgAft && <div style={{ fontSize: 12, color: "#ef4444" }}>⚠ CG aft of {CG_AFT_LIMIT}" aft limit</div>}
                </div>
              )}
            </div>

            {/* Moment Table */}
            <div className="panel" style={{ marginBottom: 16 }}>
              <div style={{ padding: "10px 10px 4px", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6b7280" }}>
                Moment Breakdown
              </div>
              <div className="table-row header">
                <span>Item</span>
                <span style={{ textAlign: "right" }}>Weight</span>
                <span style={{ textAlign: "right" }}>Arm</span>
                <span style={{ textAlign: "right" }}>Moment</span>
              </div>
              {result.rows.map((row, i) => (
                row.weight > 0 || i === 0 ? (
                  <div className="table-row" key={i}>
                    <span style={{ color: "#9ca3af" }}>{row.label}</span>
                    <span style={{ textAlign: "right" }}>{row.weight.toFixed(1)}</span>
                    <span style={{ textAlign: "right", color: "#6b7280" }}>{row.arm.toFixed(2)}"</span>
                    <span style={{ textAlign: "right" }}>{row.moment.toFixed(0)}</span>
                  </div>
                ) : null
              ))}
              <div className="table-row total">
                <span>TOTAL</span>
                <span style={{ textAlign: "right", color: result.overweight ? "#ef4444" : "#22c55e" }}>
                  {result.totalWeight.toFixed(1)}
                </span>
                <span style={{ textAlign: "right", color: "#6b7280" }}>—</span>
                <span style={{ textAlign: "right" }}>{result.totalMoment.toFixed(0)}</span>
              </div>
            </div>

            {/* CG Summary */}
            <div className="panel" style={{ padding: "14px 16px" }}>
              <div style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6b7280", marginBottom: 12 }}>
                Results Summary
              </div>
              {[
                {
                  label: "Gross Weight",
                  val: `${result.totalWeight.toFixed(1)} lbs`,
                  sub: `Max: 2,550 lbs · Margin: ${(MAX_GROSS - result.totalWeight).toFixed(1)} lbs`,
                  status: result.overweight ? "bad" : "good",
                },
                {
                  label: "Center of Gravity",
                  val: `${result.cg.toFixed(2)}"`,
                  sub: `Limits: ${CG_FWD_LIMIT}" – ${CG_AFT_LIMIT}"`,
                  status: result.cgFwd || result.cgAft ? "bad" : "good",
                },
                {
                  label: "Total Moment",
                  val: result.totalMoment.toFixed(0),
                  sub: "inch-pounds",
                  status: "neutral",
                },
              ].map(({ label, val, sub, status }) => (
                <div className="stat-row" key={label}>
                  <div>
                    <div className="stat-label">{label}</div>
                    <div style={{ fontSize: 10, color: "#4a5060", marginTop: 2 }}>{sub}</div>
                  </div>
                  <div className={`stat-val ${status === "bad" ? "bad" : status === "good" ? "good" : ""}`}>
                    {val}
                  </div>
                </div>
              ))}

              {/* CG bar */}
              <div style={{ marginTop: 14 }}>
                <div className="label-text" style={{ marginBottom: 6 }}>CG Position</div>
                <div style={{ position: "relative", height: 20, background: "#0b0e13", border: "1px solid #1a1f28", borderRadius: 2 }}>
                  {/* envelope fill */}
                  <div style={{
                    position: "absolute",
                    left: `${((CG_FWD_LIMIT - 33) / (50 - 33)) * 100}%`,
                    width: `${((CG_AFT_LIMIT - CG_FWD_LIMIT) / (50 - 33)) * 100}%`,
                    top: 0, bottom: 0,
                    background: "rgba(34,197,94,0.15)",
                    borderLeft: "1px solid #22c55e44",
                    borderRight: "1px solid #22c55e44",
                  }} />
                  {/* CG marker */}
                  <div style={{
                    position: "absolute",
                    left: `${Math.min(Math.max(((result.cg - 33) / (50 - 33)) * 100, 2), 98)}%`,
                    top: 2, bottom: 2, width: 3,
                    background: result.cgFwd || result.cgAft ? "#ef4444" : "#c8960c",
                    borderRadius: 1,
                    transform: "translateX(-50%)",
                  }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#4a5060", marginTop: 3 }}>
                  <span>33"</span>
                  <span style={{ color: "#6b7280" }}>{CG_FWD_LIMIT}" fwd limit</span>
                  <span style={{ color: "#6b7280" }}>{CG_AFT_LIMIT}" aft limit</span>
                  <span>50"</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 14, fontSize: 10, color: "#3a3f4a", textAlign: "center", lineHeight: 1.6 }}>
              For training purposes only · Always verify with official POH data<br />
              McAir Aviation · KBJC
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
