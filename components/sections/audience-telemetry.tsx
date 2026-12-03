/**
 * Illustrative telemetry chip per role card, by card order (design-spec §5.7,
 * code-owned micro-copy, invented numbers). Cards 04–06 are the extra roles:
 * tax equity & lenders, EPC & O&M teams, land teams.
 */
export function Telemetry({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div aria-hidden="true" className="aud-tele glass">
          <p className="aud-tele-label t-micro">Next 30 days</p>
          <p className="aud-tele-value">
            <b>23</b> obligations
          </p>
          <div className="aud-bars">
            {[38, 54, 30, 68, 46, 100].map((height, i) => (
              <i key={i} style={{ height: `${height}%` }} data-now={i === 5 ? "" : undefined} />
            ))}
          </div>
        </div>
      );
    case 1:
      return (
        <div aria-hidden="true" className="aud-tele glass">
          <p className="aud-tele-label t-micro">Data room</p>
          <p className="aud-tele-value">
            <b>96</b> / 100 reviewed
          </p>
          <div className="aud-progress">
            <i style={{ width: "96%" }} />
          </div>
        </div>
      );
    case 2:
      return (
        <div aria-hidden="true" className="aud-tele glass">
          <p className="aud-tele-label t-micro">Risk matrix</p>
          <p className="aud-tele-value">
            <b>3</b> high · <b>7</b> medium
          </p>
          <div className="aud-dots">
            {Array.from({ length: 10 }, (_, i) => (
              <i key={i} data-level={i < 3 ? "high" : "medium"} />
            ))}
          </div>
        </div>
      );
    case 3:
      return (
        <div aria-hidden="true" className="aud-tele glass">
          <p className="aud-tele-label t-micro">Defined terms</p>
          <p className="aud-tele-value">
            <b>214</b> linked · <b>3</b> sets
          </p>
          <div className="aud-split">
            <i style={{ flexGrow: 42 }} />
            <i style={{ flexGrow: 23 }} />
            <i style={{ flexGrow: 35 }} />
          </div>
        </div>
      );
    case 4:
      return (
        <div aria-hidden="true" className="aud-tele glass">
          <p className="aud-tele-label t-micro">NTP to COD</p>
          <p className="aud-tele-value">
            <b>6</b> / 9 milestones
          </p>
          <div className="aud-steps">
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} data-state={i < 6 ? "done" : i === 6 ? "next" : undefined} />
            ))}
          </div>
        </div>
      );
    default:
      return (
        <div aria-hidden="true" className="aud-tele glass">
          <p className="aud-tele-label t-micro">Leases</p>
          <p className="aud-tele-value">
            <b>4</b> renewals due
          </p>
          <div className="aud-dots">
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} data-level={i < 4 ? "high" : "quiet"} />
            ))}
          </div>
        </div>
      );
  }
}
