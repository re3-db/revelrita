import type { Metadata } from "next";
import Image from "next/image";
import ContactLinks from "@/components/ContactLinks";
import InquiryForm from "@/components/InquiryForm";
import { drinksMenuFrame } from "@/lib/images";
import { delay } from "@/lib/site";

export const metadata: Metadata = {
  title: "Behind the Bar",
  description:
    "Revelrita: Behind the Bar is in-home craft cocktail bartending around San Diego. No trailer: drinks made to order and served in real glassware, like a speakeasy in your living room.",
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
              A speakeasy <em className="font-fancy font-normal italic text-orange">in your living room.</em>
            </h1>
            <p className="lede">
              No trailer this time. Just me behind your bar, shaking and stirring craft cocktails to order and serving them
              in real glassware. It&apos;s the cocktail bar you&apos;d wait for a table at, except it&apos;s your house and
              your people.
            </p>
            <a className="btn mt-[26px]" href="#inquire">
              Check your date
            </a>
          </div>
          <div className="reveal" style={delay(120)}>
            <Image
              className="tall"
              src={drinksMenuFrame}
              alt="A cocktail menu in a gold frame on a wooden bar"
              sizes="(max-width: 1000px) 100vw, 50vw"
              preload
            />
          </div>
        </div>
      </section>

      <section className="deep pad">
        <div className="wrap">
          <h2 className="big reveal">Same Revelrita. A different kind of night.</h2>
          <div className="cols">
            <div className="reveal">
              <svg {...iconProps}>
                <path d="M8 3h8l-1 4H9z" />
                <path d="M9 7h6l1 14H8z" />
              </svg>
              <h3>Made to order</h3>
              <p>
                Nothing batched, nothing poured from a pitcher. Every drink is measured, shaken or stirred the moment it&apos;s
                ordered, the way a proper cocktail bar does it.
              </p>
            </div>
            <div className="reveal" style={delay(110)}>
              <svg {...iconProps}>
                <path d="M5 4h14c0 4-3 7-7 7s-7-3-7-7z" />
                <path d="M12 11v8" />
                <path d="M8 20h8" />
              </svg>
              <h3>Real glassware</h3>
              <p>The right glass for every drink, chilled and garnished properly. Not a plastic cup in the house.</p>
            </div>
            <div className="reveal" style={delay(220)}>
              <svg {...iconProps}>
                <path d="M3 11l9-7 9 7" />
                <path d="M5 10v10h14V10" />
                <path d="M10 20v-6h4v6" />
              </svg>
              <h3>Your bar, upgraded</h3>
              <p>
                I set up wherever you pour at home: the kitchen island, a bar cart, the sideboard. No trailer to park, no
                outlet to find.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band pad">
        <div className="wrap">
          <p className="statement reveal">
            <em>The best seat</em> in the house is <em>at your own bar.</em>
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
                <span>Craft cocktails, made to order</span>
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
          <h2 className="big center reveal">How it works</h2>
          <div className="steps">
            <div className="step reveal">
              <p className="num">01</p>
              <h3>We talk drinks</h3>
              <p>
                Tell me what you love to drink and what your guests do. I&apos;ll write a menu around it, from the classics
                to something new.
              </p>
            </div>
            <div className="step reveal" style={delay(110)}>
              <p className="num">02</p>
              <h3>I send the list</h3>
              <p>Your shopping list, down to the bottle, so there is no guesswork and you pay store prices.</p>
            </div>
            <div className="step reveal" style={delay(220)}>
              <p className="num">03</p>
              <h3>I take over the bar</h3>
              <p>
                I arrive early with my tools, fresh juice and garnishes, pour all night, and leave your kitchen cleaner
                than I found it.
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
              Tell me the date, the occasion and what you love to drink. I&apos;ll come back with availability and a few
              ideas for your menu.
            </p>
            <ContactLinks className="mt-[18px]" />
          </div>
          <InquiryForm variant="behind" />
        </div>
      </section>
    </>
  );
}
