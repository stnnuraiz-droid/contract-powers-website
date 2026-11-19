import solarRows from "@/assets/photos/solar-rows.jpg";
import substation from "@/assets/photos/substation-dusk.jpg";
import { GradedPhoto } from "@/components/ui/graded-photo";
import { BellIcon, CheckIcon, SearchIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import { VideoDialogButton } from "@/components/ui/video-dialog-button";
import { cn } from "@/lib/utils/cn";
import type { VideoOverviewSection } from "@/types/sections";

interface VideoOverviewSectionProps {
  section: VideoOverviewSection;
  number?: number;
}

/**
 * §03 Workflow band (design-spec §5.6): a quiet graded "flow" texture, the CMS
 * heading (and the video card when a URL exists), then three steps hung from one
 * live bus. The bus energizes on view, a packet runs along it and the nodes light
 * in sequence. The CMS poster image is deliberately ignored (local art-directed
 * photos only — the live site shares the CMS).
 */
export function VideoOverviewSectionComponent({ section, number }: VideoOverviewSectionProps) {
  const { eyebrow, heading, videoUrl, playLabel, playCaption, steps } = section;
  const hasVideo = Boolean(videoUrl?.trim());

  return (
    <section id="overview" className="spine wf relative bg-[var(--night-0)]">
      {/* Band photo: top-down panel rows, graded, uniform scrim + fades into the page. */}
      <div aria-hidden="true" className="wf-media">
        <GradedPhoto src={solarRows} exposure={0.75} sizes="100vw" quality={70} position="50% 50%">
          <div className="photo-layer wf-scrim" />
        </GradedPhoto>
      </div>

      <div className="container-x band-y relative z-10">
        <div className={cn("wf-head grid-12 items-start gap-y-[40px]", hasVideo && "wf-head-video")}>
          <div className={cn("wf-head-text col-span-full", hasVideo ? "xl:col-span-6" : "xl:col-span-8")}>
            <SectionLabel number={number} text={eyebrow} />
            {heading ? <h2 className="t-display-l cms-lines mt-[24px] text-[var(--text-1)]">{heading}</h2> : null}
          </div>

          {hasVideo ? (
            <div className="col-span-full xl:col-span-5 xl:col-start-8" data-reveal>
              <VideoDialogButton
                videoUrl={videoUrl}
                label={playLabel}
                caption={playCaption}
                tag="FIG. 05 — Substation"
                poster={
                  <GradedPhoto src={substation} exposure={0.8} sizes="(min-width: 1280px) 506px, 100vw" position="35% 40%" quality={75}>
                    <div className="photo-layer vid-scrim" />
                  </GradedPhoto>
                }
              />
            </div>
          ) : (
            <p className="t-lead wf-lead col-span-full xl:col-span-5 xl:col-start-8 xl:mt-[40px] xl:self-start">
              Upload your agreements, ask in plain language, and turn every answer into an owned obligation, all in one workspace.
            </p>
          )}
        </div>

        {steps && steps.length > 0 ? (
          <div className="wf-flow">
            <div aria-hidden="true" className="wf-bus">
              <span className="packet-h" style={{ ["--packet-dur" as string]: "4.8s" }} />
              <span className="packet-v" style={{ ["--packet-dur" as string]: "4.8s" }} />
              <svg className="wf-chevron" width="8" height="12" viewBox="0 0 8 12" fill="none">
                <path d="m1.5 1.5 5 4.5-5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <ol className="wf-steps">
              {steps.map((step, index) => (
                <li key={step._key} className="wf-step" data-reveal>
                  <span aria-hidden="true" className={cn("node wf-node", `wf-node-${Math.min(index, 2)}`)} />
                  {step.label ? <p className="t-label wf-step-label">{step.label}</p> : null}
                  {step.description ? <p className="t-title-m wf-step-desc">{step.description}</p> : null}
                  <Vignette index={index} />
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {!hasVideo ? <p className="fig-caption wf-fig">FIG. 05 — Solar array, top-down</p> : null}
      </div>
    </section>
  );
}

/* ───────── Glass vignettes: fictional product UI, illustrative only (design-spec §5.6) ───────── */

function Vignette({ index }: { index: number }) {
  if (index === 0) return <UploadVignette />;
  if (index === 1) return <AskVignette />;
  if (index === 2) return <ActVignette />;
  return null;
}

function FileGlyph() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.25 17.25a1.5 1.5 0 0 1-1.5-1.5V4.25a1.5 1.5 0 0 1 1.5-1.5h5.5l4.5 4.5v8.5a1.5 1.5 0 0 1-1.5 1.5h-8.5Z" />
      <path d="M10.5 2.75v3.5a1 1 0 0 0 1 1h3.5" />
    </svg>
  );
}

function UploadVignette() {
  return (
    <div aria-hidden="true" className="wf-vig glass">
      <ul className="wf-files">
        <li className="wf-file">
          <FileGlyph />
          <span className="wf-file-name">Sunridge_PPA_executed.pdf</span>
          <span className="wf-file-pp">142 pp</span>
          <span className="wf-file-state wf-ok">
            <CheckIcon />
            Indexed
          </span>
        </li>
        <li className="wf-file">
          <FileGlyph />
          <span className="wf-file-name">HollowCreek_LGIA.pdf</span>
          <span className="wf-file-pp">88 pp</span>
          <span className="wf-file-state wf-ok">
            <CheckIcon />
            Indexed
          </span>
        </li>
        <li className="wf-file wf-file-active">
          <FileGlyph />
          <span className="wf-file-name">CedarFlats_O&amp;M_v3.pdf</span>
          <span className="wf-file-pp">64 pp</span>
          <span className="wf-file-state">Indexing 72%</span>
          <span className="wf-progress">
            <span />
          </span>
        </li>
      </ul>
    </div>
  );
}

function AskVignette() {
  return (
    <div aria-hidden="true" className="wf-vig wf-vig-ask glass">
      <div className="wf-field">
        <SearchIcon />
        <span>What notice is required before curtailment?</span>
      </div>
      <p className="wf-answer">48 hours&rsquo; written notice before any buyer-directed curtailment.</p>
      <p className="wf-cites">
        <span className="wf-cite">PPA § 8.4(b) · p. 31</span>
        <span className="wf-cite">O&amp;M § 5.2 · p. 12</span>
      </p>
    </div>
  );
}

function ActVignette() {
  return (
    <div aria-hidden="true" className="wf-vig glass">
      <div className="wf-ob">
        <p className="wf-ob-title">Curtailment notice, 48 h</p>
        <p className="wf-ob-meta">
          <span className="wf-avatar">JT</span>
          <span className="wf-ob-owner">Owner · JT</span>
          <span className="pill pill-high">Due 14 Oct</span>
        </p>
      </div>
      <div className="wf-reminder">
        <BellIcon />
        <span>Reminder 7 days before</span>
        <span className="wf-toggle" />
      </div>
    </div>
  );
}
