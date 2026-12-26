import { PROGRAMME_REFUND, WORKSHOP_REFUND } from "@/lib/workshop";
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { NavBar, Footer } from "@/components/NavBar";
import { PixelCircuit, TickBox } from "@/components/brand/Circuit";
import { BookButton, Card, PLAYER_COLOR, Section, T } from "@/components/brand/ui";

/* ─── SECTION 1: HERO (With Integrated Video) ─── */
function Hero() {
  const section = useRef<HTMLElement>(null);
  const h1 = useRef<HTMLHeadingElement>(null);
  const proof = useRef<HTMLParagraphElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLDivElement>(null);
  return (
    <section ref={section} className="relative overflow-hidden bg-ss-ink">
      <PixelCircuit
        container={section}
        targets={[
          { ref: h1, line: 0 },
          { ref: h1, line: -1 },
          { ref: proof, line: 0 },
        ]}
        keepClear={[words, video]}
      />
      <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 md:pt-28 md:pb-24 text-center">
        <div ref={words}>
          <h1 ref={h1} className={`${T.h1} mb-6`}>
            Where do good deals <span className={T.accent}>get stuck?</span>
          </h1>
          <p className={`${T.lead} mb-5 max-w-3xl mx-auto`}>
            Sync Selling is a sales coaching programme for founders and sales teams. Joe Milnes works through real calls with your reps so they can practise what to say next time.
          </p>
          <p ref={proof} className="text-base md:text-lg font-semibold text-ss-proof mb-12">
            <a className={T.linkOnInk} href="/proof">Hear from people Joe has worked with</a>
          </p>
        </div>

        {/* Integrated Introduction Video */}
        <div ref={video} className="relative max-w-3xl mx-auto mb-12 aspect-video rounded-[4px] overflow-hidden bg-black">
          {/* @ts-ignore */}
          <wistia-player media-id="vf22l691dk" aspect="1.7777777777777777" player-color={PLAYER_COLOR}></wistia-player>
        </div>

        <BookButton className="relative">Book Your Free Qualification Call</BookButton>
      </div>
    </section>
  );
}

/* ─── SECTION 2: PROBLEM IDENTIFICATION ─── */
/* Each problem has a "symptom" (the title + opening) and a "root cause" (bolded) */
const problems = [
  {
    title: "Deals die after great conversations",
    symptom: 'Your demo goes brilliantly. Your champion says "let me get sign-off." Then silence. Weeks pass.',
    rootCause: "The deal dies in a room you were never in, because your champion had no ammunition to sell you internally.",
  },
  {
    title: "Proposals disappear into inboxes",
    symptom: 'You send the quote. Follow up once. Twice. Three times. "Still reviewing it internally."',
    rootCause: "A quote is not a boomerang. If you lose control of the sales process, you can't win.",
  },
  {
    title: "Your pipeline is full of maybes",
    symptom: "Nobody's actually saying no, but nobody's signing either. You might say \"yeah, we're still looking into it\" or \"I think we're still on for that,\" but you've got no way of telling which deals are closing this week.",
    rootCause: "You didn't ask the questions you needed to build the case for the cost of inaction, so the prospect has no idea how much it's costing them to stay in their own muck.",
  },
  {
    title: "You've wasted thousands on sales hires that didn't work out",
    symptom: "",
    rootCause: "If you haven't got a proven process and a way to measure how salespeople are performing on each and every part of it, how are you ever going to know where to coach, where to enable, and whether you've got the right people in the right seats?",
  },
];

function ProblemIdentification() {
  return (
    <Section>
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <h2 className={`${T.h2} mb-10 md:mb-12 text-center`}>
          Sound Familiar?
        </h2>
        <Card className="divide-y divide-ss-feint">
          {problems.map((p, i) => (
            <div key={i} className="px-6 py-7 md:px-10 md:py-9">
              <h3 className={`${T.cardH3} mb-3`}>
                {p.title}
              </h3>
              <p className="text-base md:text-[17px] text-ss-muted-paper leading-relaxed">
                {p.symptom}{p.symptom ? " " : ""}
                <span className={T.cardStrong}>{p.rootCause}</span>
              </p>
            </div>
          ))}
        </Card>
      </div>
    </Section>
  );
}

/* ─── SECTION 3: HOW YOU CAN WORK WITH US ─── */
const phases = [
  {
    label: "Phase 01",
    title: "Diagnose",
    body: "We look at the enquiries that turned into orders and the ones that went quiet. We go back to the calls and proposals to work out where to start.",
  },
  {
    label: "Phase 02",
    title: "Build",
    body: "If your buyers need a colleague’s approval after the demo, we can write the business case with you. Your rep then has an example to use on the next deal.",
  },
  {
    label: "Phase 03",
    title: "Coach",
    body: "Bring a deal to a coaching session. We’ll listen to what the buyer said, practise how to handle it and agree what to look for on the next call.",
  },
];

function HowItWorks() {
  return (
    <Section>
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <h2 className={`${T.h2} mb-6 text-center`}>
          How You Can Work With Us
        </h2>
        <p className={`${T.lead} text-center max-w-3xl mx-auto mb-12`}>
          We’ll use the free call to work out whether we can help. If we can, we’ll explain what we recommend and what it costs before you decide.
        </p>
        <div className="grid md:grid-cols-3 gap-5 md:gap-6 mb-12">
          {phases.map((phase, i) => (
            <Card key={i} className="p-7 md:p-8">
              <span className={T.cardKicker}>
                {phase.label}
              </span>
              <h3 className={`${T.cardH3} mt-2 mb-3`}>
                {phase.title}
              </h3>
              <p className="text-[15px] text-ss-muted-paper leading-relaxed">
                {phase.body}
              </p>
            </Card>
          ))}
        </div>
        <p className="text-base text-ss-muted-ink text-center mb-8">
          Want the full breakdown of what's included?{" "}
          <Link href="/offer" className={T.linkOnInk}>
            See the programme →
          </Link>
        </p>
        <div className="text-center">
          <BookButton>Book Your Free Qualification Call</BookButton>
        </div>
      </div>
    </Section>
  );
}

/* ─── SECTION 4: RESULTS & SOCIAL PROOF ─── */
/* CORRECTED MAPPING: wpge7ym6pc=Jordan, h4akkgj8si=Vohkus, iyot7g3u08=Matej, iu0mwb1pri=Steve */
/* Added 12 Nov 2026: 38848fuss2=Brooks (landscape since 12 Nov; named by his company only, per _revitk-ip/case-study-bank.md), la5vjca3pm=Luke at Swiftbrick (cleared to name) */
const testimonials = [
  {
    name: "Jordan, FE Growth Partner",
    result: "Why Jordan chose Joe to coach founders.",
    mediaId: "wpge7ym6pc",
  },
  {
    name: "Vohkus",
    result: "Joe’s work with the graduate sales academy.",
    mediaId: "h4akkgj8si",
  },
  {
    name: "Matej",
    result: "How Matěj approached the deals he was working on.",
    mediaId: "iyot7g3u08",
  },
  {
    name: "Steve",
    result: "What Steve changed about his sales conversations.",
    mediaId: "iu0mwb1pri",
  },
  {
    name: "Pipeline Formula",
    result: "The questions an experienced seller added to his calls.",
    mediaId: "38848fuss2",
  },
  {
    name: "Luke, Swiftbrick",
    result: "What Luke changed when quoting for building work.",
    mediaId: "la5vjca3pm",
  },
];

function SocialProof() {
  return (
    <Section>
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <h2 className={`${T.h2} mb-4 text-center`}>
          What changed for these clients?
        </h2>
        <p className="text-base md:text-lg font-semibold text-ss-proof text-center mb-12">
          Hear how they handled the conversations your team might be having today.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((t, i) => (
            <Card key={i} className="overflow-hidden flex flex-col">
              <div className="aspect-video bg-black">
                {/* @ts-ignore */}
                <wistia-player media-id={t.mediaId} aspect="1.7777777777777777" player-color={PLAYER_COLOR}></wistia-player>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-extrabold tracking-[-0.01em] text-ss-ink mb-2">
                  {t.name}
                </h3>
                <p className="text-[15px] text-ss-muted-paper leading-relaxed">
                  {t.result}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ─── SECTION 5: ABOUT JOE ─── */
function AboutJoe() {
  return (
    <Section id="about">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Joe's profile picture, the pixel split (5 Nov 2026), shown whole in its circle */}
          <div className="flex-shrink-0 w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-[5px] border-white">
            <img
              src="/joe-profile.jpg"
              alt="Joe Milnes"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className={`${T.h2} mb-6`}>
              Joe Milnes, founder of Revitk
            </h2>
            <p className={`${T.body} mb-4`}>
              Joe was Head of Sales Enablement at Vohkus, where he ran the graduate academy. He now works with founders and sales teams through Sync Selling.
            </p>
            <p className={`${T.body} mb-4`}>
              Take a call where a buyer said they’d put it to the board. Joe will ask what the board needed to decide and whether the buyer could make that case from what your rep sent them.
            </p>
            <p className={`${T.body} mb-8`}>
              If you're frustrated and feel something isn't quite right, we should talk.
            </p>
            <BookButton>Book Your Call With Joe</BookButton>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── SECTION 6: WHO THIS IS FOR ─── */
const forYou = [
  "You lead a sales team or still do the selling yourself",
  "You're generating leads but your close rate is painful",
  "Deals stall after demos and proposals disappear into inboxes",
  "You've tried hiring salespeople and they can't replicate your results",
  "You want a system your team can follow, not just more advice",
];

const notForYou = [
  "You don't have leads yet (we fix conversion, not lead generation)",
  "You're looking for a generic sales course or motivational training",
  "You want someone to make cold calls for you",
];

function WhoThisIsFor() {
  return (
    <Section>
      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <h2 className={`${T.h2} mb-10 md:mb-12 text-center`}>
          Is This Right for You?
        </h2>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <Card className="p-7 md:p-9">
            <h3 className="text-xl font-extrabold tracking-[-0.01em] text-ss-ink mb-4">
              This is for you if:
            </h3>
            <ul className="divide-y divide-ss-feint">
              {forYou.map((item, i) => (
                <li key={i} className="flex items-start gap-3 py-3.5">
                  <TickBox ticked />
                  <span className="text-base text-ss-ink">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-7 md:p-9">
            <h3 className="text-xl font-extrabold tracking-[-0.01em] text-ss-ink mb-4">
              This isn't for you if:
            </h3>
            <ul className="divide-y divide-ss-feint">
              {notForYou.map((item, i) => (
                <li key={i} className="flex items-start gap-3 py-3.5">
                  <TickBox crossed />
                  <span className="text-base text-ss-muted-paper">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </Section>
  );
}

/* ─── SECTION 7: THE DIAGNOSTIC OFFER ─── */
function Diagnostic() {
  return (
    <Section>
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
        <h2 className={`${T.h2} mb-6`}>
          What happens when I book a call?
        </h2>
        <p className={`${T.lead} mb-10`}>
          Your first conversation with Joe is free. The workshop is paid.
        </p>
        <Card className="px-7 py-8 md:px-10 md:py-9 mb-10 text-left divide-y divide-ss-feint">
          <p className="text-base md:text-[17px] text-ss-ink leading-relaxed pb-5">
            Think of a deal you expected to win. What did the buyer say that made you think it was going ahead? We’ll start there.
          </p>
          <p className="text-base md:text-[17px] text-ss-ink leading-relaxed py-5">
            If we can help, you’ll get our recommendation and the exact cost in writing before you decide.
          </p>
          <p className="text-base md:text-[17px] text-ss-ink leading-relaxed pt-5">
            {WORKSHOP_REFUND} {PROGRAMME_REFUND}
          </p>
        </Card>
        <BookButton>Book your free call</BookButton>
        <p className="mt-6"><a className={T.linkOnInk} href="/offer#before-you-decide">What the programme includes and how we work out the cost</a></p>
      </div>
    </Section>
  );
}

/* ─── SECTION 8: FAQ ─── */
const faqs: { q: string; a: string[] }[] = [
  {
    q: `What is Sync Selling?`,
    a: [
      `Sync Selling is a sales coaching programme from Joe Milnes, founder of Revitk. We work through your conversations with buyers and the material you send them, from the first enquiry to a decision.`,
      `If your best rep spots something the others miss, we’ll work out how they spotted it and what the rest of the team can try.`,
    ],
  },
  {
    q: `How does Sync Selling work with an established B2B sales team?`,
    a: [
      `Take the last proposal your team expected to win. What did the buyer say that made your rep think they’d go ahead? We’ll listen back with you and see what happened next.`,
      `Say the buyer needed their finance director’s approval. Did your rep find out what the director needed to know? If they did, let’s look at whether the proposal gave the buyer the answers. If they didn’t, we’ll practise that part of the conversation.`,
    ],
  },
  {
    q: `How can I check whether the coaching is working?`,
    a: [
      `Pick a change you can hear on a call. If a buyer needs someone else to agree, does your rep find out what that person needs to decide?`,
      `Listen to the next calls where that comes up. Then check whether the buyer took the step they agreed to. Look at orders separately once those deals have had time to close.`,
    ],
  },
  {
    q: `What is Hook, Wedge, Match?`,
    a: [
      `Three stages. Each one has a specific job.`,
      `Hook earns you a conversation. You prove you understand the prospect's world better than the ten other salespeople who called that week. No pitching. Just credibility and curiosity.`,
      `Wedge builds the business case. You help the prospect calculate what their current situation is costing them — in their numbers, not yours. When they can see the gap in pounds and pence, your solution becomes the obvious bridge.`,
      `Match presents your solution as the answer to the gap you've just built together. By this point, they're not being sold to. They're buying.`,
    ],
  },
  {
    q: `Why do deals go dark after a great demo?`,
    a: [
      `Three reasons. First, your champion can't sell upwards. The CFO asked questions your pitch deck doesn't answer. Your champion had no ROI calculator, no cost-of-inaction analysis, no answers to the political objections.`,
      `Second, you showed features instead of solving their specific problem. A feature demo feels impressive in the room but is forgettable an hour later.`,
      `Third, you didn't create enough certainty. Buyers default to "no." Doing nothing is safe. If you haven't eliminated every reason to hesitate, the deal sits in limbo.`,
    ],
  },
  {
    q: `How do I put a value on the gap?`,
    a: [
      `Ask what’s happening now and where they think they could realistically get to. Then ask how much of the difference they could have avoided.`,
      `If a team lost a tender, what would they have had to change to win it? Find that out before counting the value of the job as a saving.`,
    ],
  },
  {
    q: `What happens in the first workshop?`,
    a: [
      `We’ll work through how you sell today. Take a deal that went quiet after a demo. What happened on the call, what did your rep send and what did the buyer agree to do next?`,
      `That helps us decide what to work on first. Sometimes your rep asked exactly the right questions and the proposal left out what the buyer needed to show a colleague.`,
    ],
  },
  {
    q: `How do I improve my close rate?`,
    a: [
      `Take the last deal you expected to win. Ask your rep to play the bit of the conversation that made them think the buyer would go ahead.`,
      `Listen to what came next. Did the buyer say they’d place the order, or did they agree to another conversation? What would have to happen between the two?`,
    ],
  },
  {
    q: `What should I give my first sales hire?`,
    a: [
      `Start with a call you’d be happy for them to run. Pick the moment a buyer’s answer changed what you did next. Ask the new rep what they’d do and compare notes.`,
      `Now try the same question with a different answer. Can they explain what they’d change and why?`,
    ],
  },
  {
    q: `What is champion enablement?`,
    a: [
      `Your champion is the person inside the prospect's company who wants to buy. They liked the demo. They believe in the product. But wanting to buy and being able to buy are completely different things.`,
      `Champion enablement means giving them everything they need to sell your solution to the people who control the budget and have the power to say no. ROI calculator. Cost-of-inaction analysis. Technical FAQ. Answers to political objections.`,
      `If your champion can't sell it internally, your demo was theatre.`,
    ],
  },
  {
    q: `What is the cost of inaction?`,
    a: [
      `It’s what staying as they are costs the buyer. Take a real example and ask what happened as a result. A delayed quote might cost an evening’s work, a lost order or very little.`,
      `Ask the buyer how often that happens and what they reckon it costs them.`,
    ],
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section>
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h2 className={`${T.h2} mb-10 md:mb-12 text-center`}>
          Frequently Asked Questions
        </h2>
        <Card className="divide-y divide-ss-feint">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                className="w-full px-6 md:px-8 py-5 flex items-center justify-between gap-6 text-left min-h-[64px]"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-lg font-bold tracking-[-0.01em] text-ss-ink">
                  {faq.q}
                </span>
                <span className="text-2xl leading-none text-ss-biro flex-none">
                  {openIndex === i ? "−" : "+"}
                </span>
              </button>
              {/* Always in the page, closed or open, so a reader that doesn't
                  run JavaScript gets the answer. */}
              <div className={openIndex === i ? "px-6 md:px-8 pb-6 space-y-3" : "hidden"}>
                {faq.a.map((paragraph, j) => (
                  <p
                    key={j}
                    className={T.cardBody}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </Card>
      </div>
    </Section>
  );
}

/* ─── SECTION 9: FINAL CTA ─── */
function FinalCTA() {
  const section = useRef<HTMLElement>(null);
  const h2 = useRef<HTMLHeadingElement>(null);
  const words = useRef<HTMLDivElement>(null);
  return (
    <section ref={section} className="relative overflow-hidden bg-ss-ink border-t border-ss-hairline">
      <PixelCircuit
        container={section}
        targets={[
          { ref: h2, line: 0 },
          { ref: h2, line: -1 },
        ]}
        keepClear={[words]}
        seed={31}
        dust={60}
      />
      <div ref={words} className="relative max-w-4xl mx-auto px-6 py-20 md:py-28 text-center">
        <h2 ref={h2} className={`${T.h2} mb-8`}>
          If deals are stalling after great conversations, we should talk.
        </h2>
        <BookButton className="mb-6">Book Your Free Qualification Call</BookButton>
        <p className="text-sm text-ss-muted-ink">
          30 minutes. No obligation. If we can help, you'll know. If we can't, we'll tell you.
        </p>
      </div>
    </section>
  );
}

/* ─── FAQ SCHEMA INJECTION ─── */
function HomepageFAQSchema() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "homepage-faq-schema";
    // Dynamically build from visible FAQ content
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://revitk.com/#faq",
      "mainEntity": faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a.join(" ")
        }
      }))
    };
    script.text = JSON.stringify(faqSchema);
    document.head.appendChild(script);
    return () => {
      const el = document.getElementById("homepage-faq-schema");
      if (el) el.remove();
    };
  }, []);
  return null;
}

/* ─── PAGE ASSEMBLY ─── */
export default function NewHome() {
  return (
    <>
      <HomepageFAQSchema />
      <NavBar />
      <Hero />
      <ProblemIdentification />
      <HowItWorks />
      <SocialProof />
      <AboutJoe />
      <WhoThisIsFor />
      <Diagnostic />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}
