import type { Metadata } from "next";
import Image from "next/image";
import ContactLinks from "@/components/ContactLinks";
import InquiryForm from "@/components/InquiryForm";
import { martiniOldFashionedCheers } from "@/lib/images";
import { delay } from "@/lib/site";

export const metadata: Metadata = {
  title: "Behind the Bar",
  description:
    "Revelrita: Behind the Bar is in-home craft cocktail bartending around San Diego: a menu curated for your occasion, every drink made to order and served in real glassware.",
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
              alt="A martini with olives and an old fashioned in real glassware, raised for a toast"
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
                The menu starts with your event: the season, the setting, the people in the room and what they like to
                drink. Each cocktail is chosen to fit it.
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
                Fresh juice, proper ice, the right glass and garnish. Every drink is measured and made to order, never
                batched.
              </p>
            </div>
            <div className="reveal" style={delay(220)}>
              <svg {...iconProps}>
                <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
              <h3>The best drink they&apos;ve had</h3>
              <p>That&apos;s the standard for every guest, from the first cocktail of the night to the last.</p>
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
                <span>Your home, around San Diego</span>
              </li>
              <li>
                <span>Behind the bar</span>
                <span>Me, Helen</span>
              </li>
              <li>
                <span>The drinks</span>
                <span>Written for you, made to order</span>
              </li>
              <li>
                <span>Glassware</span>
                <span>Real glass, never plastic</span>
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
              <h3>Tell me your story</h3>
              <p>
                What you like to drink, what you&apos;re celebrating and who will be there. That&apos;s where the menu
                starts.
              </p>
            </div>
            <div className="step reveal" style={delay(110)}>
              <p className="num">02</p>
              <h3>I write your menu</h3>
              <p>
                A short menu built around you, named for your night, printed and framed. Then your shopping list, down to
                the bottle, at store prices.
              </p>
            </div>
            <div className="step reveal" style={delay(220)}>
              <p className="num">03</p>
              <h3>You savor it</h3>
              <p>
                I arrive early with my tools, fresh juice and garnishes, make every drink to order, and leave your kitchen
                cleaner than I found it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pad bg-peach" id="inquire">
        <div className="wrap split">
          <div className="reveal">
            <h2 className="big">Pull up a stool.</h2>
            <p className="lede text-ink">
              Tell me the date, what you&apos;re celebrating and what you love to drink. I&apos;ll come back with
              availability and the first few lines of your menu.
            </p>
            <ContactLinks className="mt-[18px]" />
          </div>
          <InquiryForm variant="behind" />
        </div>
      </section>
    </>
  );
}
