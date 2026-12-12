import { BUILD_TRACKER_SAMPLE } from '../data/enhancementsData.js';
import '../css/sections/enhancements.css';

/**
 * TrackBuildSection
 * Mockup of a client "Track Your Build" dashboard appended to the Process page.
 * Uses clearly labelled editable placeholder milestones.
 */
export default function TrackBuildSection() {
  return (
    <section className="sec nv enh-sec" aria-label="Track your build dashboard preview">
      <div className="w">
        <div className="sec-head">
          <div>
            <span className="eye">Client Portal Preview (Placeholder)</span>
            <h2>Track Your <em>Build</em> Live</h2>
          </div>
          <p>Sample milestone tracker showing how homeowners can review stage progress, inspections and schedule updates.</p>
        </div>

        <div className="tracker-card glass-panel">
          <div className="tracker-head">
            <div>
              <strong>Project Milestone Overview</strong>
              <span>Editable sample status board — no live client data</span>
            </div>
            <span className="tracker-pill">In Progress</span>
          </div>

          <div className="tracker-list">
            {BUILD_TRACKER_SAMPLE.map((row) => (
              <div key={row.stage} className="tracker-row">
                <div className="tracker-row-top">
                  <strong>{row.stage}</strong>
                  <span className={`tracker-status status-${row.status.toLowerCase().replace(/\s+/g, '-')}`}>
                    {row.status} · {row.progress}%
                  </span>
                </div>
                <div className="tracker-bar" aria-hidden="true">
                  <div className="tracker-fill" style={{ width: `${row.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
