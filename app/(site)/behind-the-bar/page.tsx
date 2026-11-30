import type { Metadata } from "next";
import Image from "next/image";
import ContactLinks from "@/components/ContactLinks";
import InquiryForm from "@/components/InquiryForm";
import { martiniOldFashionedCheers } from "@/lib/images";
import { delay } from "@/lib/site";

export const metadata: Metadata = {
  title: "Behind the Bar",
  description:
    "Revelrita: Behind the Bar is in-home craft cocktail bartending around San Diego: a cocktail menu written around you, every drink made to order and served in real glassware.",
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
              Cocktails that <em className="font-fancy font-normal italic text-orange">feel like you.</em>
            </h1>
            <p className="lede">
              I come to your home and pour a menu written around you: the bourbon your dad swears by, the margarita from
              your honeymoon, the drink you&apos;ve been meaning to try. Every cocktail made to order and served in real
              glassware, for the people you love most.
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
          <h2 className="big reveal">Made slowly, with care.</h2>
          <div className="cols">
            <div className="reveal">
              <svg {...iconProps}>
                <path d="M8 3h8l-1 4H9z" />
                <path d="M9 7h6l1 14H8z" />
              </svg>
              <h3>Made in the moment</h3>
              <p>
                Nothing batched, nothing waiting in a pitcher. Each drink is measured, shaken or stirred when it&apos;s asked
                for, because every pour deserves its own moment.
              </p>
            </div>
            <div className="reveal" style={delay(110)}>
              <svg {...iconProps}>
                <path d="M5 4h14c0 4-3 7-7 7s-7-3-7-7z" />
                <path d="M12 11v8" />
                <path d="M8 20h8" />
              </svg>
              <h3>Poured into real glass</h3>
              <p>
                The right glass for every drink, chilled and garnished with care. It changes how a cocktail feels in your
                hand.
              </p>
            </div>
            <div className="reveal" style={delay(220)}>
              <svg {...iconProps}>
                <path d="M3 11l9-7 9 7" />
                <path d="M5 10v10h14V10" />
                <path d="M10 20v-6h4v6" />
              </svg>
              <h3>At home, where it matters</h3>
              <p>
                Your kitchen island, your bar cart, your sideboard. No trailer and no crowd, just your people gathered around
                your own bar.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band pad">
        <div className="wrap">
          <p className="statement reveal">
            <em>The milestones</em> and <em>the ordinary nights</em> both deserve a beautiful drink.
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
                What you love to drink, what you&apos;re celebrating, who will be there. A favorite trip, a family recipe,
                an inside joke. It all finds its way into the glass.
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
