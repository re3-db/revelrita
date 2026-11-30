import type { Metadata } from "next";
import Image from "next/image";
import ContactLinks from "@/components/ContactLinks";
import InquiryForm from "@/components/InquiryForm";
import { martiniOldFashionedCheers } from "@/lib/images";
import { delay } from "@/lib/site";

export const metadata: Metadata = {
  title: "Behind the Bar",
  description:
    "Revelrita: Behind the Bar brings craft cocktail service into your home in San Diego. Every menu is designed for your occasion and every drink is made to order.",
  alternates: { canonical: "/behind-the-bar" },
};

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.7",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export default function BehindTheBarPage() {
  return (
    <>
      <section className="subhero">
        <div className="wrap duo">
          <div className="reveal">
            <p className="eyebrow">Revelrita: Behind the Bar</p>
            <h1 className="mt-[16px]">
              Cocktails that <em className="font-fancy font-normal italic text-orange">tell a story.</em>
            </h1>
            <p className="lede">
              There&apos;s an art to curating drinks for the moments that matter. Revelrita: Behind the Bar brings it into
              your home, with a menu built for your occasion and every cocktail made to order with the thoughtfulness your
              event deserves.
            </p>
            <a className="btn mt-[26px]" href="#inquire">
              Check your date
            </a>
          </div>
          <div className="reveal" style={delay(120)}>
            {/* A portrait photo, so a taller box than .tall's to keep both glasses in frame */}
            <Image
              className="tall h-[clamp(440px,48vw,640px)] object-[50%_55%]"
              src={martiniOldFashionedCheers}
              alt="A martini with olives and an old fashioned raised for a toast"
              sizes="(max-width: 1000px) 100vw, 50vw"
              preload
            />
          </div>
        </div>
      </section>

      <section className="deep pad">
        <div className="wrap">
          <h2 className="big reveal">Crafted with your moment in mind.</h2>
          <div className="cols">
            <div className="reveal">
              <svg {...iconProps}>
                <path d="M6 3h12v18H6z" />
                <path d="M9 8h6" />
                <path d="M9 12h6" />
                <path d="M9 16h4" />
              </svg>
              <h3>Designed for the occasion</h3>
              <p>
                Every menu starts with your event and the people in it. Each cocktail is chosen to fit the night.
              </p>
            </div>
            <div className="reveal" style={delay(110)}>
              <svg {...iconProps}>
                <path d="M5 4h14c0 4-3 7-7 7s-7-3-7-7z" />
                <path d="M12 11v8" />
                <path d="M8 20h8" />
              </svg>
              <h3>Every detail considered</h3>
              <p>
                Every drink is measured and made to order with fresh juice and good ice. Nothing is batched.
              </p>
            </div>
            <div className="reveal" style={delay(220)}>
              <svg {...iconProps}>
                <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
              <h3>The best drink they&apos;ve had</h3>
              <p>That&apos;s the goal for every guest and every cocktail I pour.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band pad">
        <div className="wrap">
          <p className="statement reveal">
            <em>For the nights</em> you want people <em>to remember.</em>
          </p>
        </div>
      </section>

      {/* No photo here until there are in-home ones: every current drink photo is in a cup */}
      <section className="pad">
        <div className="wrap max-w-[820px]">
          <div className="reveal">
            <h2 className="big center">The details</h2>
            <ul className="speclist">
              <li>
                <span>Where</span>
                <span>Your home in San Diego</span>
              </li>
              <li>
                <span>Behind the bar</span>
                <span>Helen</span>
              </li>
              <li>
                <span>The drinks</span>
                <span>Craft cocktails made to order</span>
              </li>
              <li>
                <span>Made for</span>
                <span>Intimate gatherings at home</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="pad bg-sky">
        <div className="wrap">
          <h2 className="big center reveal">How it comes together</h2>
          <div className="steps">
            <div className="step reveal">
              <p className="num">01</p>
              <h3>Tell me about your night</h3>
              <p>Share what you&apos;re celebrating and what you like to drink. That&apos;s where the menu starts.</p>
            </div>
            <div className="step reveal" style={delay(110)}>
              <p className="num">02</p>
              <h3>I design your menu</h3>
              <p>
                You get a menu made for your event and printed in a frame. I also send a shopping list so you buy exactly
                what you need.
              </p>
            </div>
            <div className="step reveal" style={delay(220)}>
              <p className="num">03</p>
              <h3>I take care of the bar</h3>
              <p>I arrive early and make every drink to order. Your kitchen is spotless when I leave.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pad bg-peach" id="inquire">
        <div className="wrap split">
          <div className="reveal">
            <h2 className="big">Pull up a stool.</h2>
            <p className="lede text-ink">
              Tell me about your night and I&apos;ll come back with availability and ideas for your menu.
            </p>
            <ContactLinks className="mt-[18px]" />
          </div>
          <InquiryForm variant="behind" />
        </div>
      </section>
    </>
  );
}
