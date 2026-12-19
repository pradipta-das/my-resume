"use client";

import React, { useLayoutEffect, useRef } from "react";
import { getImageProps } from "next/image";

// The intro's desk scene: the <img> props Next would render, used inside a
// <picture> so AVIF can be offered first.
const { props: INTRO_IMAGE } = getImageProps({
  src: "/img-1.webp",
  alt: "A cup of coffee beside a laptop and notebook on a desk, drawn in halftone",
  width: 1200,
  height: 1381,
  sizes: "(min-width: 640px) 40vw, 100vw",
});

// The client strip, the same way: one file, used three times by the looping
// strip (a sizer and two copies). The column is 84–160px wide.
const { props: CLIENT_STRIP } = getImageProps({
  src: "/client-strip.webp",
  alt: "",
  width: 360,
  height: 1133,
  sizes: "(min-width: 1024px) 160px, (min-width: 768px) 120px, 85px",
});

function ClientStrip({ alt, className }: { alt: string; className?: string }) {
  return (
    <picture className="contents">
      <source type="image/avif" srcSet="/client-strip-180.avif 180w, /client-strip.avif 360w" sizes={CLIENT_STRIP.sizes} />
      <img {...CLIENT_STRIP} alt={alt} aria-hidden={alt === "" ? true : undefined} className={className} />
    </picture>
  );
}

// The iceberg diagram, the same way. It's contained in its box, so it's drawn
// about 700px wide on large screens (650px tall) and 210px on phones (195px).
const ICEBERG_SIZE = { width: 1400, height: 1292 };
const { props: ICEBERG_IMAGE } = getImageProps({
  src: "/iceberg.webp",
  alt: "Iceberg diagram: the UI, behaviours and visuals show above the waterline; the UX, goals, thoughts, motivation and emotion sit below it",
  ...ICEBERG_SIZE,
  sizes: "(min-width: 1024px) 700px, (min-width: 640px) 50vw, 210px",
});

// The portrait beside the numbers, set in the brick-line frame (transparent
// around the photo), drawn at 1622×1332, twice the old frame's size.
const { props: METRICS_IMAGE } = getImageProps({
  src: "/metrics-portrait.webp",
  alt: "Pradipta Das, arms folded and smiling, drawn in halftone",
  width: 1622,
  height: 1332,
  sizes: "(min-width: 640px) 50vw, 100vw",
});

// The process image: a halftone spread of hand tools, cropped from the
// original to 1400×1701 (the bottom edge dropped). The frame is half the
// row's width, so it is cropped further by object-cover.
const { props: TOOLS_IMAGE } = getImageProps({
  src: "/img-2.webp",
  alt: "Hand tools laid out on a workbench: pliers, screwdrivers, a saw, a folding ruler and a box of screws, drawn in halftone",
  width: 1400,
  height: 1701,
  sizes: "50vw",
});
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { animateSections } from "../utils/animateSections";
import { magnetic } from "../utils/magnetic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);
}

/*
 * GSAP hooks used in the markup below. Every animation is scoped to the
 * <main> element, so these selectors never leak outside this component.
 * The shared ones (data-reveal, data-split, data-count, data-divider, ...)
 * and the border drawing are documented in utils/animateSections.
 *
 *   data-section="<name>"     one per section, use as a ScrollTrigger trigger
 *   data-sequence             the "Ideas become BLUEPRINTS become Experiences"
 *                             statement, played as a scroll-tied sequence
 *                             through its data-seq parts
 *   data-iceberg             iceberg frame: the tip is uncovered first, then
 *                             what lies below the waterline (tied to scroll)
 *   data-marquee              strip that loops its [data-marquee-track] upwards
 *   data-magnetic             link that leans towards the pointer (mouse only)
 */

// Waterline of the iceberg drawing, as a fraction of the image height.
const ICEBERG_WATERLINE = 0.525;

// The studio figures come from StudioLNC's "By the numbers" (studiolnc.dev).
const STATS = [
  { value: 18, suffix: "", label: "Years building websites" },
  { value: 120, suffix: "+", label: "Websites shipped" },
  { value: 41, suffix: "%", label: "Average speed gain" },
];

// The front page's three smaller stories, under the headline.
const HERO_STORIES = [
  {
    section: "Case Files",
    title: "Metro Gold Now Loads 2.5× Faster on Phones",
    text: "Mobile load time fell from 5.1s to 2.0s. Nivshakti's went from 3.9s to 1.8s. Here's how.",
    cta: "Read the case studies",
    href: "/case-studies",
  },
  {
    section: "Pricing",
    title: "What Will Your Website Cost?",
    text: "A free estimator gives you a price range and a timeline before you talk to anyone.",
    cta: "Try the estimator",
    href: "/cost-estimator",
  },
  {
    section: "Consultations",
    title: "Free Call. No Pitch.",
    text: "Bring a half-formed idea or a website that isn't working. You'll get honest advice.",
    cta: "Book a free call",
    href: "/free-consultation",
  },
];

export default function HomeBody() {
  const rootRef = useRef<HTMLElement | null>(null);

  // Section animations. Layout effect so the "from" states are applied before
  // the browser paints; mm.revert() undoes every tween and ScrollTrigger.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(rootRef);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const root = rootRef.current!;

      // Shared reveals, headings, counters and border drawing.
      const undoSections = animateSections(root);

      // STATEMENT SEQUENCE, tied to scroll, in two steps:
      //   1. "Ideas become" slides in, then BLUEPRINTS scrambles into being.
      //   2. "Ideas become" slides out, BLUEPRINTS glides to the start of the
      //      second line and "become Experiences." slides in after it.
      // The two lines share one grid cell (.is-sequenced); without motion they
      // simply stack.
      const sequenced = gsap.utils.toArray<HTMLElement>("[data-sequence]");
      sequenced.forEach((el) => {
        const part = (name: string) => el.querySelector<HTMLElement>(`[data-seq='${name}']`)!;
        const [ideas, word, scramble, slot, experiences] = ["ideas", "blueprints", "scramble", "slot", "experiences"].map(part);

        el.classList.add("is-sequenced");
        gsap.set(scramble, { textContent: "" });

        // How far BLUEPRINTS travels to reach the slot, measured without any
        // transform it currently has (so it stays right after a resize).
        const offset = (axis: "x" | "y") => () => {
          const from = word.getBoundingClientRect();
          const to = slot.getBoundingClientRect();
          const current = Number(gsap.getProperty(word, axis));
          return axis === "x" ? to.left - (from.left - current) : to.top - (from.top - current);
        };

        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "bottom 35%",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          })
          // Step 1
          .from(ideas, { x: -80, autoAlpha: 0, duration: 1 })
          .to(
            scramble,
            {
              duration: 1.6,
              ease: "none",
              scrambleText: { text: "BLUEPRINTS", chars: "upperCase", revealDelay: 0.5 },
            },
            "-=0.3",
          )
          .to({}, { duration: 0.8 }) // hold on "Ideas become BLUEPRINTS"
          // Step 2
          .to(ideas, { x: -80, autoAlpha: 0, duration: 0.8, ease: "power2.in" })
          .to(word, { x: offset("x"), y: offset("y"), duration: 1.2, ease: "power3.inOut" }, "-=0.4")
          .from(experiences, { x: 80, autoAlpha: 0, duration: 1 }, "-=0.6")
          .to({}, { duration: 0.6 }); // hold on "BLUEPRINTS become Experiences."
      });
      const undoSequence = () => sequenced.forEach((el) => el.classList.remove("is-sequenced"));

      // ICEBERG
      gsap.utils.toArray<HTMLElement>("[data-iceberg]").forEach((el) => {
        const img = el.querySelector("img")!;

        // Waterline as a percentage of the frame, allowing for the letterbox
        // that object-contain adds above and below the drawing.
        const waterline = () => {
          const ratio = (img.naturalHeight || ICEBERG_SIZE.height) / (img.naturalWidth || ICEBERG_SIZE.width);
          const height = Math.min(img.clientHeight, img.clientWidth * ratio);
          const top = (img.clientHeight - height) / 2;
          return ((top + height * ICEBERG_WATERLINE) / img.clientHeight) * 100;
        };

        gsap
          .timeline({
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              end: "bottom 45%",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            img,
            { clipPath: "inset(0% 0% 100% 0%)" },
            {
              clipPath: () => `inset(0% 0% ${100 - waterline()}% 0%)`,
              duration: 1,
              ease: "power2.out",
            },
          )
          .to(img, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, "+=0.4");
      });

      // PEOPLE STRIP
      // Stacked copies scroll up by one copy's height and repeat, so the loop
      // is seamless. There are three, because a copy is shorter than the frame
      // and two would leave a gap at the bottom before the loop restarts.
      // Paused while the strip is off screen.
      gsap.utils.toArray<HTMLElement>("[data-marquee]").forEach((el) => {
        const track = el.querySelector<HTMLElement>("[data-marquee-track]")!;
        const loop = gsap.to(track, {
          yPercent: -100 / track.children.length,
          duration: 30,
          ease: "none",
          repeat: -1,
          paused: true,
        });

        ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        });
      });

      return () => {
        undoSections();
        undoSequence();
      };
    });

    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () =>
      magnetic(rootRef.current!),
    );

    return () => mm.revert();
  }, []);

  return (
    <main ref={rootRef} className="page">
      {/* =====================================================
          HERO
      ====================================================== */}

      {/* A newspaper front page: masthead, headline, standfirst, and three
          smaller stories that link to the rest of the site. All text, so it
          loads fast and search engines read every word. */}
      <section data-section="hero" className="hero">
        <div data-reveal="fade-up" className="hero-masthead">
          <span>Vol. XVIII · On the web since 2008</span>
          <span className="hero-masthead-title">The Blueprint</span>
          <span>Founder, StudioLNC · Granicus since 2012</span>
        </div>

        {/* The h1 says what I do, for search; the headline under it is display copy. */}
        <h1 data-reveal="fade-up" className="hero-kicker">
          Pradipta Das · Consulting Developer for WordPress, Shopify &amp; Next.js
        </h1>

        <p data-split="words" className="hero-headline">
          After 18 Years and 120+ Websites, Pradipta Das Still Starts With a Conversation
        </p>

        <p data-reveal="fade-up" className="hero-deck">
          The founder of StudioLNC, and a consultant and contract developer for Granicus since 2012, has built WordPress,
          Shopify and Next.js websites from Kolkata for clients in India, the US, the UK, Canada and Australia. The method
          hasn&apos;t changed: listen first, build second.
        </p>

        <div data-reveal="stagger" className="hero-stories">
          {HERO_STORIES.map((story) => (
            <div key={story.href} className="hero-story">
              <span className="hero-story-section">{story.section}</span>
              <h2 className="hero-story-title">
                {/* Stretched over the whole story (see .hero-story-link). */}
                <Link href={story.href} className="hero-story-link">
                  {story.title}
                </Link>
              </h2>
              <p className="body-copy">{story.text}</p>
              <span aria-hidden="true" className="hero-story-more">
                {story.cta} →
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          INTRO
      ====================================================== */}

      <section data-section="intro" className="intro-grid">
        <div data-reveal="image" data-drift className="intro-image">
          {/* AVIF where supported (the halftone is far smaller as AVIF);
              otherwise Next's optimised WebP. */}
          <picture className="contents">
            <source type="image/avif" srcSet="/img-1-800.avif 800w, /img-1.avif 1200w" sizes={INTRO_IMAGE.sizes} />
            <img {...INTRO_IMAGE} alt={INTRO_IMAGE.alt} className="image-cover" />
          </picture>
        </div>

        <div className="intro-content">
          <div className="intro-title">
            <p data-split="words" className="display-title">
              Every remarkable website begins long before the first line of code.
            </p>
          </div>

          <div data-reveal="fade-up" className="content-block-large">
            <span className="eyebrow">Chapter I - The Seed</span>

            <h2 className="display-heading">
              What Eighteen Years in Web Development Taught Me About Ideas
            </h2>

            <p className="body-copy mt-4">
              Somewhere along the way, I noticed that the projects which went well rarely started
              with a design. They started with a conversation: someone explaining, a little unsure,
              what they wanted to change. The idea was small and unfinished, a seed rather than a
              plan, and that was exactly the right place to begin.
            </p>

            <p className="body-copy mt-3">
              Those conversations, with clients from India to the US, the UK, Canada and Australia,
              have taken me through most corners of the web: custom WordPress
              builds, Shopify stores, Next.js and React applications, Tailwind CSS interfaces, and
              the SQL and MySQL databases quietly holding it all together. The tools keep changing.
              The lesson hasn&apos;t: a good idea deserves patience before it gets pixels.
            </p>

            <Link href="/about" data-magnetic className="display-link link-redraw mt-4">
              The Longer Story
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          BLUEPRINT STATEMENT
      ====================================================== */}

      <section data-section="statement" className="statement">
        {/* The heading is the sentence once, for screen readers and search
            engines. The visible lines beside it are decorative and kept out
            of the heading, so its text doesn't repeat the animated words. */}
        <h2 className="sr-only">Ideas become blueprints. Blueprints become experiences.</h2>

        {/* Two lines sharing one spot (see the STATEMENT SEQUENCE effect):
            "Ideas become BLUEPRINTS", then "BLUEPRINTS become Experiences." */}
        <div aria-hidden="true" data-sequence className="section-caption statement-sequence">
          <span className="statement-line">
            <span data-seq="ideas" className="inline-block">
              Ideas become
            </span>{" "}
            {/* The sizer reserves the final width (drawn by CSS, so it adds no
                text), so the centred line doesn't shift while the overlay
                scrambles through wider letters. */}
            <span data-seq="blueprints" className="text-brand relative inline-block">
              <span data-text="BLUEPRINTS" className="statement-sizer"></span>
              <span data-seq="scramble" className="absolute left-0 top-0 whitespace-nowrap">
                BLUEPRINTS
              </span>
            </span>
          </span>

          {/* The slot marks where BLUEPRINTS moves to for the second line. */}
          <span className="statement-line">
            <span data-seq="slot" className="text-brand inline-block">
              BLUEPRINTS
            </span>{" "}
            <span data-seq="experiences" className="inline-block">
              become Experiences.
            </span>
          </span>
        </div>
      </section>

      {/* =====================================================
          BLUEPRINT GRID
      ====================================================== */}

      <section data-section="blueprint" className="blueprint-grid">
        {/* LEFT COLUMN
            On mobile both columns flatten into one flow; the max-sm:order-*
            classes pair each image with the copy it illustrates. */}

        <div className="blueprint-left">
          <div data-reveal="fade-up" className="strategy-block max-sm:order-1">
            <span className="eyebrow">Chapter II - The Intent</span>

            <h2 className="display-heading">
              Why the Most Important Part of a Website Is the Part You Can&apos;t See
            </h2>

            <p className="body-copy mt-4">
              People often ask me for a new design. Usually what they are really after is a
              different outcome: more enquiries, a store that sells, a site their team isn&apos;t
              afraid to update. The design is the tip of the iceberg. The intent sits underneath it.
            </p>

            <p className="body-copy mt-3">
              So my first questions are rarely about colours. Who is this for? What should they feel,
              and what should they do next? The answers shape the information architecture, the
              user journeys, the content each page needs to be found in search, and the technical
              SEO that holds it all up. Get the intent right and the design almost suggests itself.
            </p>

            <Link href="/case-studies" data-magnetic className="display-link link-sweep mt-4">
              See It in Practice
            </Link>
          </div>

          <div className="purpose-row max-sm:order-3">
            <div className="purpose-block">
              <h3 data-split="words" className="purpose-title">
                Every movement <br />
                has a purpose.
              </h3>
            </div>

            <div data-reveal="image" data-drift className="image-block">
              <picture className="contents">
                <source type="image/avif" srcSet="/img-2-800.avif 800w, /img-2.avif 1400w" sizes={TOOLS_IMAGE.sizes} />
                <img {...TOOLS_IMAGE} alt={TOOLS_IMAGE.alt} className="image-cover" />
              </picture>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}

        <div className="blueprint-right">
          <div data-iceberg className="blueprint-image max-sm:order-2">
            <picture className="contents">
              <source
                type="image/avif"
                srcSet="/iceberg-700.avif 700w, /iceberg.avif 1400w"
                sizes={ICEBERG_IMAGE.sizes}
              />
              <img {...ICEBERG_IMAGE} alt={ICEBERG_IMAGE.alt} className="image-contain" />
            </picture>
          </div>

          <div
            data-reveal="fade-up"
            className="content-block max-sm:order-4"
          >
            <span className="eyebrow">Chapter III - The Process</span>

            <h2 className="display-heading">
              From Discovery to Deployment, the Unglamorous Way
            </h2>

            <p className="body-copy mt-4">
              My process isn&apos;t a secret, and it isn&apos;t clever. Listen first. Sketch the
              structure before the screens. Choose the platform last, once the problem is clear:
              WordPress when content leads, Shopify when products do, Next.js and Tailwind CSS when
              the experience needs to be custom and fast.
            </p>

            <p className="body-copy mt-3">
              Then build in small, visible steps, test on real devices, measure page speed honestly,
              and launch only when it&apos;s ready. Most website problems I&apos;ve been asked to
              untangle trace back to a step someone skipped. Skipping them has never saved anyone
              time.
            </p>

            <Link href="/case-studies" data-magnetic className="display-link link-sweep mt-4">
              Explore Cases
            </Link>
          </div>

          {/* HUMAN + AI */}

          <div className="human-ai max-sm:order-5 max-sm:border-t max-sm:border-black">
            <div className="human-ai-title">
              <h3 data-split="scrub">
                Human creativity
                <br />
                +
                <br />
                Artificial intelligence
                <br />
                =
                <br />
                Better together.
              </h3>
            </div>
          </div>
        </div>

        {/* Under the left column on screen, but last in the markup, so the
            chapters read II, III, IV in order (see .blueprint-synapse). */}

        <div data-reveal="fade-up" className="content-block blueprint-synapse max-sm:order-6">
          <span className="eyebrow">Chapter IV - The Synapse</span>

          <h2 className="display-heading">
            Human Intelligence, Artificial Intelligence, and What Happens in Between
          </h2>

          <p className="body-copy mt-4">
            AI is remarkably good at the repetitive parts of web development: boilerplate, first
            drafts of tests, digging through documentation. What it can&apos;t do is sit with a
            client and hear what they didn&apos;t quite say. That part is still human, and I
            suspect it always will be.
          </p>

          <p className="body-copy mt-3">
            The interesting work happens where the two meet. I treat AI like a fast, eager junior
            colleague: helpful, occasionally wrong, always reviewed. The effect is less time
            typing and more time thinking about architecture, accessibility and the people who
            will use the site. Done this way, AI-assisted web development doesn&apos;t make a
            website feel less human. It leaves more room for the human parts.
          </p>

          <Link href="/cost-estimator" data-magnetic className="display-link link-sweep mt-4">
            Try the AI Estimator
          </Link>
        </div>
      </section>

      {/* =====================================================
          SUCCESS
      ====================================================== */}

      <section data-section="success" className="success-grid">
        <div className="success-people">
          <div data-reveal="image" data-marquee className="people-list">
            <div className="people-frame">
              {/* Invisible sizer keeps the strip's original footprint. */}
              <ClientStrip alt="" className="image-cover invisible" />

              {/* Each copy stops at the strip's last separator, cutting off the
                  partial face below it, so the loop's seam lands on a line
                  rather than between two half faces. */}
              <div data-marquee-track className="people-track">
                <div className="people-copy">
                  <ClientStrip alt="Halftone faces standing in for the clients I've worked with" />
                </div>
                <div className="people-copy" aria-hidden="true">
                  <ClientStrip alt="" />
                </div>
                <div className="people-copy" aria-hidden="true">
                  <ClientStrip alt="" />
                </div>
              </div>
            </div>
          </div>

          <div className="success-title">
            <h3 data-split="words">
              Success isn&apos;t <br />
              measured in <br />
              projects. <br />
              It&apos;s measured <br />
              in trust.
            </h3>
          </div>
        </div>

        <div data-reveal="fade-up" className="partnership">
          <span className="eyebrow">Chapter V - The X-Factor</span>

          <h2 className="display-heading">The Real X-Factor Has Always Been the People</h2>

          <p className="body-copy mt-4">
            You&apos;ll notice the faces here are drawn, not photographed. Many of the people I
            build for, founders, marketing teams and agencies who bring me in behind the scenes,
            would rather stay out of a stranger&apos;s portfolio. I respect that, so these sketches
            stand in for them. Discretion is part of the job.
          </p>

          <p className="body-copy mt-3">
            If eighteen years have taught me anything, it&apos;s that the code is rarely the hardest
            part of web development. Understanding the person on the other side of the call is.
            Many clients have stayed for years, through redesigns, platform migrations and new
            ideas. That&apos;s simply what happens when people feel heard, and when the advice is
            honest even if it&apos;s the simpler, cheaper option.
          </p>

          <p className="body-copy mt-3">
            My longest working relationship began in 2012 with Vision, which merged with Granicus in
            2016. I joined as a consultant and contract developer, and the role has grown with me:
            I&apos;m still with them today, consulting across projects on front ends, custom themes
            and accessibility.
          </p>

          <Link href="/case-studies" data-magnetic className="display-link link-sweep mt-4">
            Read Their Stories
          </Link>
        </div>
      </section>

      {/* =====================================================
          CLOSING STATEMENT
      ====================================================== */}

      <section data-section="closing" className="statement">
        <h2 data-split="words" className="section-caption">
          Every story begins...with a blank page.
        </h2>
      </section>

      {/* =====================================================
          METRICS
      ====================================================== */}

      <section data-section="metrics" className="metrics-grid">
        <div className="metrics-content">
          <div data-reveal="fade-up" className="content-block">
            <span className="eyebrow">Chapter VI - The Chronicles</span>

            <h2 className="display-heading">Every Project Leaves a Story Behind</h2>

            <p className="body-copy mt-4">
              Eighteen years on, the chronicles are mostly made of small moments: an online store
              that finally felt effortless, a WordPress site a team could update without calling
              anyone, a page that went from slow to instant. With my team at StudioLNC, those moments
              now come with numbers: more than 120 websites shipped, 1,400 audits run, and an average
              41% speed gain on the sites we fix.
            </p>

            <p className="body-copy mt-3">
              I write some of those lessons down in{" "}
              <Link href="/blog" className="underline underline-offset-2">
                The Journal
              </Link>
              , and I turn others into tools at{" "}
              <a href="https://www.studiolnc.dev" className="underline underline-offset-2">
                StudioLNC
              </a>
              , the web development studio I founded to keep websites fast, accessible and secure.
              And if you&apos;re carrying a story of your own, half-formed or fully planned, I&apos;m
              always happy to listen. No pitch, just a conversation.
            </p>

            <Link href="/free-consultation" data-magnetic className="display-link link-sweep mt-4">
              Start a Conversation
            </Link>
          </div>

          <div className="stats">
            {STATS.map((stat) => (
              <div key={stat.label} data-divider className="stat last:before:hidden">
                <div className="stat-number">
                  <span data-count>{stat.value}</span>
                  {stat.suffix && <sup>{stat.suffix}</sup>}
                </div>

                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal="image" data-drift className="metrics-image">
          <picture className="contents">
            <source type="image/avif" srcSet="/metrics-portrait-811.avif 811w, /metrics-portrait.avif 1622w" sizes={METRICS_IMAGE.sizes} />
            <img {...METRICS_IMAGE} alt={METRICS_IMAGE.alt} className="image-cover" />
          </picture>
        </div>
      </section>
    </main>
  );
}
