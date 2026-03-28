import Link from "next/link";
import styles from "./HomePage.module.css";

const heroCases = [
  {
    type: "Boutique hospitality concept",
    target: "Desert pavilion launch",
    prompt:
      "Turn the brief, references, and studio tone into three clear directions with one strong recommendation."
  },
  {
    type: "Interior design package",
    target: "Coastal members club",
    prompt:
      "Group references by atmosphere, flag the strongest story, and prepare a client-ready narrative."
  },
  {
    type: "Brand environment deck",
    target: "Independent coffee roastery",
    prompt:
      "Frame a grounded visual system that carries from signage to packaging without losing warmth."
  }
];

const features = [
  {
    eyebrow: "Agentic Intelligence",
    title: "Studio context stays in the loop.",
    body:
      "StudioNomad keeps the brief, references, lead direction, and active discussion in one working surface so the agent can respond with coherent output."
  },
  {
    eyebrow: "Canvas-Native Workflow",
    title: "Artifacts stay spatial and editable.",
    body:
      "Directions, notes, reference groups, and presentation summaries live on a persistent canvas instead of being flattened into chat history."
  },
  {
    eyebrow: "Precise Editing",
    title: "Select, mark, and refine only what matters.",
    body:
      "Quick Edit and selection-aware commands keep feedback scoped to the active artifact instead of regenerating the whole project every time."
  },
  {
    eyebrow: "Presentation Readiness",
    title: "Move from working mess to client logic.",
    body:
      "The system is built to convert direction exploration into a cleaner, explainable recommendation without rebuilding the project from scratch."
  }
];

const canvasArtifacts = [
  { title: "Brief", meta: "Input", body: "Climate-first hospitality brief with low-noise material logic.", tone: "plain" },
  { title: "Analysis", meta: "Insight", body: "Tension between atmospheric identity and approval-safe restraint.", tone: "soft" },
  { title: "References", meta: "Cluster", body: "Thermal mass, filtered light, muted metals, tactile stone.", tone: "image" },
  { title: "Direction B", meta: "Lead", body: "Balanced path: porous veil over grounded masonry.", tone: "lead" }
];

export default function HomePage() {
  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <Link href="/" className={styles.brand}>
          StudioNomad
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          <a href="#features">Features</a>
          <a href="#workflow">Workflow</a>
          <a href="#launch">Launch</a>
        </nav>
        <div className={styles.actions}>
          <span className={styles.status}>Phase 2</span>
          <Link href="/canvas" className={styles.primaryAction}>
            Open Canvas
          </Link>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>AI Design Partner</p>
          <h1 className={styles.title}>
            Design a <span>{heroCases[0].type}</span>
            <br />
            for a <span>{heroCases[0].target}</span>
          </h1>
          <p className={styles.lead}>
            StudioNomad turns brief, references, and working conversation into
            structured directions on a persistent canvas.
          </p>
          <div className={styles.composer} data-testid="home-hero-composer">
            <div className={styles.promptLabel}>Prompt</div>
            <p className={styles.promptText}>{heroCases[0].prompt}</p>
            <Link href="/canvas" className={styles.primaryAction}>
              Start Session
            </Link>
          </div>
        </div>

        <div className={styles.preview} data-testid="home-canvas-preview">
          <div className={styles.previewChrome}>
            <div className={styles.previewDot} />
            <div className={styles.previewDot} />
            <div className={styles.previewDot} />
            <span className={styles.previewTitle}>Studio Session / Desert Pavilion</span>
          </div>
          <div className={styles.previewBody}>
            <aside className={styles.previewRail}>
              <span>Sel</span>
              <span>Hand</span>
              <span>Mark</span>
              <span>Up</span>
            </aside>
            <div className={styles.previewCanvas}>
              {canvasArtifacts.map((artifact) => (
                <article
                  key={artifact.title}
                  className={`${styles.previewCard} ${styles[artifact.tone]}`}
                >
                  <p className={styles.cardMeta}>{artifact.meta}</p>
                  <h2>{artifact.title}</h2>
                  <p>{artifact.body}</p>
                </article>
              ))}
            </div>
            <aside className={styles.previewThread}>
              <p className={styles.threadMeta}>Agent Thread</p>
              <div className={styles.threadBubble}>
                Three directions framed. Direction B is strongest for internal review.
              </div>
              <div className={styles.threadBubbleSecondary}>
                Prepare client-ready narrative and tighten material language.
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.featureGrid} id="features" data-testid="home-feature-grid">
        {features.map((feature) => (
          <article key={feature.title} className={styles.featureCard}>
            <p className={styles.eyebrow}>{feature.eyebrow}</p>
            <h2>{feature.title}</h2>
            <p>{feature.body}</p>
          </article>
        ))}
      </section>

      <section className={styles.workflow} id="workflow">
        <div>
          <p className={styles.eyebrow}>Workflow</p>
          <h2>Brief to direction, without losing the wall.</h2>
        </div>
        <div className={styles.workflowSteps}>
          <div>1. Brief and studio context</div>
          <div>2. Reference grouping</div>
          <div>3. Direction framing</div>
          <div>4. Presentation-ready lead</div>
        </div>
      </section>

      <section className={styles.launch} id="launch">
        <div>
          <p className={styles.eyebrow}>Launch</p>
          <h2>Move into the canvas.</h2>
          <p>
            The home page is now connected to the new `/canvas` route. The next
            implementation step is real session persistence and Playwright
            coverage over the shell.
          </p>
        </div>
        <Link href="/canvas" className={styles.primaryAction}>
          Enter Canvas
        </Link>
      </section>
    </main>
  );
}
