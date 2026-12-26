import { PROGRAMME_REFUND, WORKSHOP_REFUND } from "@/lib/workshop";
// The Sync Selling System offer page.
// Shared with buyers around a sales call. Keep booking in the shared navigation only.
import { useEffect, useRef } from 'react';
import { IMAGES } from '@/lib/constants';
import { NavBar, Footer } from '@/components/NavBar';
import { PixelCircuit } from '@/components/brand/Circuit';

const styles = `
  /* Sync Selling skin D, ink look (Joe, 12 Nov 2026). Every band is ink, reading
     sits on white cards, yellow is light on ink only, biro for anything pressed. */
  .ofr {
    --ink: #111D4A;
    --biro: #1F3FBF;
    --feint: #C9D8EE;
    --yellow: #FFE414;
    --proof: #AAB6DC;
    --muted-ink: #AEB8DC;
    --muted-paper: #4B5680;
    --hairline: #1A2760;
    --dust-bright: #3C50A0;
    font-family: 'Schibsted Grotesk', -apple-system, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
    background: var(--ink);
    color: #fff;
    line-height: 1.6;
    font-size: 17px;
  }
  .ofr h1, .ofr h2, .ofr h3, .ofr h4 { font-family: inherit; text-wrap: balance; letter-spacing: -0.02em; }
  .ofr .wrap { max-width: 1060px; margin: 0 auto; padding: 0 24px; position: relative; }
  .ofr .narrow { max-width: 760px; margin-left: auto; margin-right: auto; }
  .ofr section { padding: 96px 0; border-top: 1px solid var(--hairline); }
  .ofr .eyebrow {
    font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase;
    font-weight: 700; color: var(--yellow); margin-bottom: 18px;
  }
  .ofr .accent { color: var(--yellow); }

  .ofr .hero { background: var(--ink); padding: 112px 0 96px; position: relative; overflow: hidden; }
  .ofr .hero h1 { font-size: clamp(38px, 6vw, 66px); font-weight: 900; line-height: 1.04; letter-spacing: -0.03em; max-width: 17ch; color: #fff; }
  .ofr .hero .lede { font-size: clamp(18px, 2.4vw, 21px); color: var(--muted-ink); max-width: 50ch; margin: 26px 0 8px; }
  .ofr .light, .ofr .dark { background: var(--ink); color: #fff; }
  /* the FAQ runs straight on from Fit, so no rule between them */
  .ofr section.light + section.light { border-top: 0; }
  .ofr h2 { font-size: clamp(30px, 4.4vw, 44px); font-weight: 800; line-height: 1.08; margin-bottom: 14px; color: #fff; }
  .ofr .sub { font-size: 18px; max-width: 62ch; color: var(--muted-ink); }

  .ofr .steps { display: grid; gap: 24px; margin-top: 52px; }
  .ofr .step {
    background: #fff; color: var(--ink); padding: 40px 38px; border-radius: 4px;
    display: grid; grid-template-columns: 92px 1fr; gap: 28px; align-items: start;
  }
  .ofr .step-no { font-size: 56px; font-weight: 900; color: var(--biro); line-height: 1; letter-spacing: -0.03em; }
  .ofr .step-week { font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 700; color: var(--muted-paper); margin-top: 10px; }
  .ofr .step h3 { font-size: 28px; font-weight: 800; color: var(--ink); margin-bottom: 6px; }
  .ofr .step .promise { font-size: 18px; font-weight: 600; color: var(--ink); margin-bottom: 18px; }
  .ofr .step ul { list-style: none; display: grid; margin: 0; padding: 0; border-top: 1px solid var(--feint); }
  .ofr .step li { padding: 12px 0 12px 26px; position: relative; color: var(--muted-paper); font-size: 16px; border-bottom: 1px solid var(--feint); }
  .ofr .step li::before { content: ""; position: absolute; left: 0; top: 24px; width: 12px; height: 2px; background: var(--biro); }
  .ofr .step li strong { color: var(--ink); font-weight: 700; }

  .ofr .shot { margin-top: 28px; }
  /* Reserve space so lazy images above the workshop answer do not move the link target. */
  .ofr .shot img { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: contain; display: block; border-radius: 4px; border: 1px solid var(--feint); }
  .ofr .shot-label {
    font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase;
    color: var(--muted-paper); font-weight: 700; margin-top: 12px;
  }
  .ofr .dark .shot img { border-color: var(--hairline); }
  .ofr .dark .shot-label { color: var(--proof); }

  .ofr .si-grid { display: grid; grid-template-columns: 1fr 1.05fr; gap: 56px; align-items: start; margin-top: 48px; }
  .ofr .si-comps { display: grid; gap: 22px; }
  .ofr .si-comp { background: #fff; border-radius: 4px; padding: 28px 28px 22px; }
  .ofr .comp-for { font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 700; color: var(--biro); margin: 0 0 12px; }
  .ofr .si-comp ul { list-style: none; display: grid; margin: 0; padding: 0; }
  .ofr .si-comp li { padding: 10px 0 10px 22px; position: relative; font-size: 16px; color: var(--ink); border-top: 1px solid var(--feint); }
  .ofr .si-comp li::before { content: ""; position: absolute; left: 0; top: 22px; width: 11px; height: 2px; background: var(--biro); }
  .ofr .si-footnote { margin-top: 44px; font-size: 17px; color: var(--muted-ink); max-width: 60ch; }
  .ofr .si-footnote strong { color: #fff; }

  .ofr .case-example { margin-top: 22px; padding: 30px 34px; background: #fff; color: var(--ink); border-radius: 4px; display: flex; gap: 28px; align-items: center; flex-wrap: wrap; }
  .ofr .case-example .big { font-size: 30px; font-weight: 900; letter-spacing: -0.02em; color: var(--biro); }
  .ofr .case-example p { font-size: 16px; color: var(--muted-paper); max-width: 56ch; }

  .ofr .guarantee {
    margin-top: 40px; border: 1px solid var(--dust-bright); border-radius: 4px;
    padding: 30px 34px; max-width: 760px;
  }
  .ofr .guarantee h4 { font-size: 22px; font-weight: 800; margin-bottom: 8px; color: #fff; }
  .ofr .guarantee p { font-size: 16px; color: var(--muted-ink); }
  .ofr .after-line { margin-top: 32px; font-size: 16px; color: var(--muted-ink); max-width: 62ch; }

  .ofr .fit-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 22px; margin-top: 44px; }
  .ofr .fit { background: #fff; border-radius: 4px; padding: 34px 32px; }
  .ofr .fit h4 { font-size: 22px; font-weight: 800; color: var(--ink); margin-bottom: 10px; }
  .ofr .fit ul { list-style: none; display: grid; margin: 0; padding: 0; }
  .ofr .fit li { padding: 12px 0 12px 32px; position: relative; font-size: 16px; color: var(--ink); border-top: 1px solid var(--feint); }
  .ofr .fit.no li { color: var(--muted-paper); }
  .ofr .fit li::before { content: ""; position: absolute; left: 0; top: 14px; width: 20px; height: 20px; background-size: 20px 20px; background-repeat: no-repeat; }
  .ofr .fit.yes li::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'%3E%3Crect x='1.5' y='2.5' width='13' height='13' rx='1' fill='none' stroke='%23111D4A' stroke-width='1.8'/%3E%3Cpath d='M4.6 9.6 C5.9 10.8 6.9 12.1 7.6 13.4 C9.3 9.7 11.7 6.4 15 3.9' fill='none' stroke='%231F3FBF' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
  .ofr .fit.no li::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'%3E%3Crect x='1.5' y='2.5' width='13' height='13' rx='1' fill='none' stroke='%23111D4A' stroke-width='1.8'/%3E%3Cpath d='M4.8 5.6 C6.8 8 9 10.6 11.4 12.6 M11.2 5.4 C9.2 7.9 7 10.3 4.9 12.4' fill='none' stroke='%234B5680' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E"); }

  .ofr .faq { margin-top: 40px; display: grid; gap: 0; background: #fff; border-radius: 4px; }
  .ofr .faq details { border-bottom: 1px solid var(--feint); }
  .ofr .faq details:last-child { border-bottom: 0; }
  .ofr .faq summary {
    cursor: pointer; list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 24px;
    padding: 22px 28px; min-height: 64px; font-weight: 700; font-size: 18px; color: var(--ink);
  }
  .ofr .faq summary::-webkit-details-marker { display: none; }
  .ofr .faq summary::after { content: "+"; font-size: 26px; line-height: 1; color: var(--biro); font-weight: 400; }
  .ofr .faq details[open] summary::after { content: "–"; }
  .ofr .faq .a { padding: 0 28px 26px; font-size: 16px; color: var(--muted-paper); max-width: 66ch; }

  .ofr .final { background: var(--ink); text-align: center; padding: 120px 0; border-top: 1px solid var(--hairline); position: relative; overflow: hidden; }
  .ofr .final h2 { font-size: clamp(34px, 5.4vw, 58px); font-weight: 900; letter-spacing: -0.03em; }

  @media (max-width: 720px) {
    .ofr section { padding: 64px 0; }
    .ofr .hero { padding: 64px 0 60px; }
    .ofr .step { grid-template-columns: 1fr; gap: 10px; padding: 30px 24px; }
    .ofr .si-grid { grid-template-columns: 1fr; gap: 36px; }
    .ofr .fit, .ofr .case-example { padding: 28px 24px; }
    .ofr .faq summary { padding: 18px 20px; font-size: 17px; }
    .ofr .faq .a { padding: 0 20px 22px; }
    .ofr .final { padding: 80px 0; }
  }
`;

export default function Offer() {
  useEffect(() => {
    document.title = 'Sync Selling with Joe Milnes | Programme, cost and guarantee';
    if (window.location.hash === "#before-you-decide") {
      document.getElementById("before-you-decide")?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  // The pixel circuit lines find the headline lines through these
  const heroBox = useRef<HTMLDivElement>(null);
  const heroH1 = useRef<HTMLHeadingElement>(null);
  const heroLede = useRef<HTMLParagraphElement>(null);
  const heroWords = useRef<HTMLDivElement>(null);
  const finalBox = useRef<HTMLDivElement>(null);
  const finalH2 = useRef<HTMLHeadingElement>(null);
  const finalSub = useRef<HTMLParagraphElement>(null);
  const finalWords = useRef<HTMLDivElement>(null);

  return (
    <>
      <NavBar />
      <div className="ofr">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      {/* ================= HERO ================= */}
      <div className="hero" ref={heroBox}>
        <PixelCircuit
          container={heroBox}
          targets={[
            { ref: heroH1, line: 0 },
            { ref: heroH1, line: -1 },
            { ref: heroLede, line: 0 },
          ]}
          keepClear={[heroWords]}
          seed={11}
        />
        <div className="wrap" ref={heroWords}>
          <div className="eyebrow">Revitk · The Sync Selling System</div>
          <h1 ref={heroH1}>
            How does Sync Selling work <span className="accent">with your team?</span>
          </h1>
          <p className="lede" ref={heroLede}>We work through sales your team expected to win, agree what to change and practise it with your reps on the calls they’re already making.</p>
          <p className="after-line"><a style={{ color: 'inherit', textDecoration: 'underline' }} href="#before-you-decide">What does it cost and what does the guarantee cover?</a></p>
        </div>
      </div>

      {/* ================= WHAT YOU GET ================= */}
      <section className="light">
        <div className="wrap">
          <div className="eyebrow">How it works</div>
          <h2>What you get</h2>
          <p className="sub">The standard programme runs for eight weeks. If you’re a founder, we’ll work through the calls you make yourself. If you manage a team, we’ll agree what to coach and practise it with your reps.</p>

          <div className="steps">
            <div className="step">
              <div>
                <div className="step-no">1</div>
                <div className="step-week">Week 1</div>
              </div>
              <div>
                <h3>Clarity</h3>
                <p className="promise">We look at where your team loses sales and which of those deals you could reasonably expect to win.</p>
                <ul>
                  <li><strong>Your sales figures.</strong> We look at how many enquiries turn into meetings, proposals and orders, then check where buyers drop out.</li>
                  <li><strong>Your market, researched.</strong> What your buyers say. What your competitors promise. Where the gaps are.</li>
                  <li><strong>One report.</strong> We’ll recommend what to change first and explain what we saw in your sales conversations.</li>
                </ul>
                <div className="shot">
                  <img src={IMAGES.diagnosticReport} alt="The Sales Diagnostic Report: red, amber and green scores, revenue leakage by stage, priority recommendations" loading="lazy" />
                  <p className="shot-label">The diagnostic report · Every stage scored red, amber or green · Yours to keep</p>
                </div>
                <div className="shot">
                  <img src={IMAGES.salesBlueprintPremium} alt="The sales process blueprint: every stage mapped, every missing asset flagged" loading="lazy" />
                  <p className="shot-label">The blueprint · Your process mapped, every gap flagged</p>
                </div>
              </div>
            </div>

            <div className="step">
              <div>
                <div className="step-no">2</div>
                <div className="step-week">Weeks 2–4</div>
              </div>
              <div>
                <h3>Build</h3>
                <p className="promise">We turn what your best people do into something another rep can use.</p>
                <ul>
                  <li><strong>What your buyer needs.</strong> If someone else needs to approve the purchase, we’ll help your team put the case in writing.</li>
                  <li><strong>How your team can practise.</strong> We use examples from your calls to show your reps what to ask and when.</li>
                  <li><strong>Yours to keep.</strong> You keep the work we’ve done for your business, including the guides we’ve written for your reps.</li>
                </ul>
                <div className="shot">
                  <img src={IMAGES.playbookCollection} alt="Nine bound Revitk sales playbooks: discovery, demo, proposals, cold email, cold calling, appointment setting, lead nurture, objection handling" loading="lazy" />
                  <p className="shot-label">Examples of playbooks for discovery calls and handling objections</p>
                </div>
                <div className="shot">
                  <img src={IMAGES.trainingThumbnails} alt="The Revitk training academy: a video library your team works through" loading="lazy" />
                  <p className="shot-label">Examples of training videos for your team</p>
                </div>
              </div>
            </div>

            <div className="step">
              <div>
                <div className="step-no">3</div>
                <div className="step-week">Weeks 1–8</div>
              </div>
              <div>
                <h3>Embed</h3>
                <p className="promise">We coach your reps on deals they’re working on now.</p>
                <ul>
                  <li><strong>In the workshop.</strong> We’ll agree which part of the sale to work on first and what you want to see your team do differently.</li>
                  <li><strong>In practice.</strong> We’ll use a real example so your rep can try a different approach.</li>
                  <li><strong>On the next call.</strong> Listen for what your rep changed and check how the buyer responded.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SYNC INTEL ================= */}
      <section className="dark">
        <div className="wrap">
          <div className="eyebrow">Sync Intel</div>
          <h2>
            Which deals <span className="accent">need your help?</span>
          </h2>
          <p className="sub">Sync Intel helps you review calls and prepare for the next conversation. We’ll confirm the tools and access included in your programme in writing.</p>

          <div className="si-grid">
            <div className="si-comps">
              <div className="si-comp">
                <div className="comp-for">For you, the founder</div>
                <ul>
                  <li>See where deals are at risk</li>
                  <li>Know whether a deal should be in your pipeline at all</li>
                  <li>Compare a recorded call with your playbook</li>
                </ul>
              </div>
              <div className="si-comp">
                <div className="comp-for">For your sales team</div>
                <ul>
                  <li>Know what to do on the next deal</li>
                  <li>Know what to say</li>
                  <li>Your emails written for you</li>
                  <li>Business cases drafted. Proposals written.</li>
                </ul>
              </div>
            </div>

            <div>
              <div className="shot" style={{ marginTop: 0 }}>
                <img src="/images/sync-intel-risk.jpg" alt="Sync Intel on a laptop: Bridgewater Ltd flagged at risk, no next meeting booked, with the follow-up email ready to send" loading="lazy" />
                <p className="shot-label">The deal flagged. The email already written. One click.</p>
              </div>
              <div className="shot">
                <img src="/images/sync-intel-coach.jpg" alt="A Sync Intel coaching note from Joe: the Finance Director was mentioned at 14:32 and never picked up, with the message to send before Thursday" loading="lazy" />
                <p className="shot-label">A coaching note from your last call. Tactical, timestamped, done for you.</p>
              </div>
            </div>
          </div>

          <p className="si-footnote">
            A rep says the finance director is on board. Where did the buyer say that? Listen back to the exchange before you count the sale in your forecast.
          </p>
        </div>
      </section>

      {/* ================= PROOF ================= */}
      <section className="light">
        <div className="wrap">
          <div className="eyebrow">Proof</div>
          <h2>What changed for a founder who was running her own demos?</h2>
          <p className="sub">Maddy Cooper at Flourish explains how she changed what she asked before showing a buyer the product.</p>
          <div className="case-example">
            <div className="big">More yeses and a shorter sales cycle</div>
            <p>That’s what Maddy reported. Flourish was also changing what it sold, so the interview can’t tell us how much of the change came from coaching.</p>
            <p style={{ marginTop: 16 }}><a style={{ color: 'inherit', textDecoration: 'underline' }} href="https://youtu.be/CFyFa9la2dY?t=644">Watch Maddy explain what changed from 10:44</a></p>
          </div>
        </div>
      </section>

      <section className="dark" id="before-you-decide" style={{ scrollMarginTop: 88 }}>
        <div className="wrap narrow">
          <div className="eyebrow">Before you decide</div>
          <h2>How much does Sync Selling cost?</h2>
          <p className="sub">That depends on what you need help with, how many people are in your sales team and how much of the work you'd like us to do for you.</p>
          <p className="after-line">The initial conversation with me is completely free. If I think we can help, I'll walk you through what I'd recommend, why and exactly what it'll cost. You'll have everything in writing before you make a decision.</p>
          <div className="guarantee">
            <h4>What if I decide the workshop wasn’t worth it?</h4>
            <p>The workshop is paid. {WORKSHOP_REFUND}</p>
            <p style={{ marginTop: 14 }}>{PROGRAMME_REFUND}</p>
          </div>
        </div>
      </section>

      {/* ================= FIT ================= */}
      <section className="light">
        <div className="wrap">
          <div className="eyebrow">Fit</div>
          <h2>Who it's for</h2>
          <div className="fit-grid">
            <div className="fit yes">
              <h4>This is for you if</h4>
              <ul>
                <li>You lead a sales team or still do the selling yourself</li>
                <li>You have leads, but too few become customers</li>
                <li>You want to understand what your best reps do differently</li>
                <li>You want deals to close without you on every call</li>
              </ul>
            </div>
            <div className="fit no">
              <h4>This is not for you if</h4>
              <ul>
                <li>You need more leads, not better conversion</li>
                <li>You have nothing to sell yet</li>
                <li>You want someone else to do the selling forever</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="light" style={{ paddingTop: 0 }}>
        <div className="wrap narrow">
          <div className="eyebrow">Straight answers</div>
          <h2>Questions</h2>
          <div className="faq">
            <details>
              <summary>Is this a course?</summary>
              <div className="a">We work with you on your own sales calls, proposals and live deals. Your reps practise how they’ll handle those conversations with your buyers.</div>
            </details>
            <details>
              <summary>My business is different. Will this fit?</summary>
              <div className="a">If you already have enquiries and good opportunities keep stalling, bring an example to the free call. We’ll work out whether coaching could help. If the problem is getting enough enquiries, that’s where we’d start looking instead.</div>
            </details>
            <details>
              <summary>How much of my time does it take?</summary>
              <div className="a">Allow time for the workshop and coaching sessions, and for your reps to practise between calls. We’ll agree who needs to attend and confirm the schedule in writing before you decide.</div>
            </details>
            <details>
              <summary>What happens after the eight weeks?</summary>
              <div className="a">You keep the work we’ve done for you. If you’d like ongoing support, we’ll agree what that includes, how long you’ll have access and the cost in writing.</div>
            </details>
            <details>
              <summary>Who actually delivers it?</summary>
              <div className="a">Joe Milnes leads the coaching. The team at Revitk helps build the materials you’ll use. We’ll agree who you’ll work with before you start.</div>
            </details>
          </div>
        </div>
      </section>

      {/* ================= FINAL ================= */}
      <div className="final" ref={finalBox}>
        <PixelCircuit
          container={finalBox}
          targets={[
            { ref: finalH2, line: 0 },
            { ref: finalSub, line: 0 },
          ]}
          keepClear={[finalWords]}
          seed={23}
          dust={60}
        />
        <div className="wrap" ref={finalWords}>
          <div className="eyebrow">The Sync Selling System</div>
          <h2 ref={finalH2}>
            Where did the deal <span className="accent">go quiet?</span>
          </h2>
          <p className="sub" ref={finalSub} style={{ maxWidth: '48ch', margin: '18px auto 0' }}>
            Bring a deal you expected to win. We’ll talk through what happened and whether we can help.
          </p>
        </div>
      </div>

      </div>
      <Footer />
    </>
  );
}
