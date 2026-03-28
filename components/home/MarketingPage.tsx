import Link from "next/link";

const featureSections = [
  {
    eyebrow: "Agentic intelligence",
    title: "Thinking in design systems, not isolated prompts.",
    body:
      "StudioNomad keeps brief, references, and studio voice in one working context so each move builds on the last one."
  },
  {
    eyebrow: "Targeted editing",
    title: "Refine only what matters.",
    body:
      "Select one artifact, one frame, or one direction, then issue a scoped change instead of regenerating the whole workspace."
  },
  {
    eyebrow: "Direction continuity",
    title: "Keep concept language consistent across iterations.",
    body:
      "Lead direction, material logic, and presentation framing stay visible on canvas while the agent continues the thread."
  },
  {
    eyebrow: "Reference search",
    title: "Bring references in as working context.",
    body:
      "Uploads and reference discoveries belong inside the project session instead of disappearing into a chat history."
  }
];

const previewCards = [
  {
    title: "Brief",
    meta: "Project framing",
    body: "Climate-first pavilion for hospitality review with grounded material logic."
  },
  {
    title: "Analysis",
    meta: "AI interpretation",
    body: "Atmosphere without resort imagery. Identity without spectacle."
  },
  {
    title: "Directions",
    meta: "Lead concept",
    body: "Option B / Dune Lattice balances porosity, shade, and a buildable steel veil."
  }
];

export default function MarketingPage() {
  return (
    <main className="marketingPage">
      <header className="marketingHeader">
        <div className="marketingHeaderInner">
          <Link href="/" className="marketingBrand">
            StudioNomad
          </Link>
          <nav className="marketingNav" aria-label="Primary">
            <a href="#home">Home</a>
            <a href="#pricing">Pricing</a>
            <a href="#news">News</a>
          </nav>
          <div className="marketingHeaderActions">
            <button type="button" className="marketingThemeButton">
              Light
            </button>
            <Link href="/canvas" className="marketingPrimaryButton">
              Open canvas
            </Link>
          </div>
        </div>
      </header>

      <section id="home" className="marketingHero">
        <div className="marketingHeroCopy">
          <p className="marketingEyebrow">AI design partner for structured concept work</p>
          <h1>
            Design a
            <span>direction board</span>
            from brief, references, and studio voice.
          </h1>
          <p className="marketingIntro">
            StudioNomad turns project framing, reference logic, and discussion into persistent
            canvas artifacts instead of disposable chat replies.
          </p>
          <div className="marketingHeroActions">
            <Link href="/canvas" className="marketingPrimaryButton">
              Start project
            </Link>
            <a href="#features" className="marketingSecondaryButton">
              Review product
            </a>
          </div>
          <div className="marketingPromptBar" aria-label="Prompt preview">
            <span>Develop three climate-led directions for a hospitality pavilion.</span>
            <Link href="/canvas">Run in canvas</Link>
          </div>
        </div>

        <div className="marketingPreview">
          <div className="marketingPreviewChrome">
            <div className="marketingPreviewWindow">
              <div className="marketingPreviewToolbar">
                <div className="marketingPreviewProject">Desert Pavilion / Session 01</div>
                <div className="marketingPreviewModes">
                  <span>Thinking</span>
                  <span>Claude</span>
                </div>
              </div>
              <div className="marketingPreviewBody">
                <aside className="marketingPreviewRail">
                  <span>S</span>
                  <span>H</span>
                  <span>M</span>
                  <span>+</span>
                </aside>
                <div className="marketingPreviewCanvas">
                  {previewCards.map((card) => (
                    <article key={card.title} className="marketingPreviewCard">
                      <p>{card.meta}</p>
                      <h2>{card.title}</h2>
                      <span>{card.body}</span>
                    </article>
                  ))}
                </div>
                <aside className="marketingPreviewPanel">
                  <p>Thread</p>
                  <div className="marketingPreviewMessage user">
                    Frame 3 directions and keep the palette grounded.
                  </div>
                  <div className="marketingPreviewMessage assistant">
                    Direction B is the strongest bridge between climate response and identity.
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="marketingFeatures">
        {featureSections.map((section) => (
          <article key={section.eyebrow} className="marketingFeatureCard">
            <p className="marketingEyebrow">{section.eyebrow}</p>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </article>
        ))}
      </section>

      <section className="marketingClosingCta">
        <div>
          <p className="marketingEyebrow">Canvas-first workflow</p>
          <h2>Move from brief to lead direction inside one persistent session.</h2>
        </div>
        <Link href="/canvas" className="marketingPrimaryButton">
          Enter canvas
        </Link>
      </section>
    </main>
  );
}
