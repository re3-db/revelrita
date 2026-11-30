"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { sendInquiry, type InquiryResult } from "@/app/actions";
import DatePicker from "@/components/DatePicker";
import { delay } from "@/lib/site";

type Variant = "home" | "book" | "behind";

const drinkChoices = (variant: Variant) => [
  { value: "beer-wine", label: "Beer and wine" },
  {
    value: "beer-wine-cocktails",
    label: variant === "home" ? "Beer, wine and a couple of cocktails" : "Beer, wine and cocktails",
  },
  { value: "mocktails", label: "Mocktails only" },
  { value: "unsure", label: "No idea, help me decide!" },
];

/**
 * The "Check your date" inquiry form. The home page shows a shorter version on
 * a sky card; /book adds placeholders and an event-type field. /behind-the-bar
 * is the /book version for in-home cocktail service: it asks what they love to
 * drink instead of the package question, and tags the inquiry with its service.
 * Once sent, the fields give way to a thank-you message.
 */
export default function InquiryForm({ variant }: { variant: Variant }) {
  // Behind the Bar uses the full /book layout
  const book = variant !== "home";
  const behind = variant === "behind";
  const [result, setResult] = useState<InquiryResult | null>(null);
  const [pending, startTransition] = useTransition();
  const note = useRef<HTMLParagraphElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  const sent = result?.ok === true;

  useEffect(() => {
    if (sent) {
      // The card shrinks to just the message, so bring it into view and move focus to it
      thanks.current?.scrollIntoView({ block: "center" });
      thanks.current?.focus({ preventScroll: true });
    } else if (book && result) {
      note.current?.scrollIntoView({ block: "nearest" });
    }
  }, [book, result, sent]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    startTransition(async () => {
      let res: InquiryResult;
      try {
        res = await sendInquiry(data);
      } catch {
        res = { ok: false, message: "Something went wrong sending that. Email fun@revelrita.com and we'll get right back to you." };
      }
      setResult(res);
      if (res.ok) form.reset();
    });
  }

  // One spacing between every field, on both versions: the grid's gap, then the same below it
  const gap = book ? "mb-[16px]" : "mt-[16px]";

  // Same <form> element either way, so its scroll-reveal state carries over
  const cardClass = `card reveal ${book ? "bg-paper" : "bg-sky"}`;

  if (sent) {
    return (
      <form className={cardClass} style={delay(120)} onSubmit={(e) => e.preventDefault()}>
        <p className={`eyebrow ${book ? "" : "text-ink"}`}>Inquiry sent</p>
        <h2 ref={thanks} tabIndex={-1} className="mt-[14px] text-[clamp(34px,3.6vw,48px)] outline-none">
          Thank you!{" "}
          <em className={`block font-fancy font-normal italic ${book ? "text-orange" : "text-ember"}`}>We&apos;re on it.</em>
        </h2>
        {result.message && <p className="mt-[16px] text-[19px]">{result.message}</p>}
        <button
          type="button"
          className="mt-[24px] cursor-pointer border-0 bg-transparent p-0 font-sans text-[15px] font-semibold text-ink underline"
          onClick={() => setResult(null)}
        >
          Send another inquiry
        </button>
      </form>
    );
  }

  return (
    <form className={cardClass} style={delay(120)} onSubmit={onSubmit}>
      <input
        type="hidden"
        name="source"
        value={behind ? "Behind the Bar page" : book ? "Book page" : "Home page"}
      />
      {behind && <input type="hidden" name="service" value="behind-the-bar" />}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor={`${variant}-company`}>Company</label>
        <input id={`${variant}-company`} name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={`form-grid gap-[16px] ${book ? "mb-[16px]" : ""}`}>
        <div>
          <label htmlFor={`${variant}-name`}>Your name</label>
          <input id={`${variant}-name`} name="name" autoComplete="name" placeholder={book ? "Helen Smith" : undefined} />
        </div>
        <div>
          <label htmlFor={`${variant}-email`}>Email</label>
          <input
            id={`${variant}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={book ? "you@email.com" : undefined}
          />
        </div>
        <div>
          <label htmlFor={`${variant}-phone`}>Cell phone</label>
          <input
            id={`${variant}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={book ? "(760) 555-0123" : undefined}
          />
        </div>
        <div>
          <label htmlFor={`${variant}-guests`}>Guest count</label>
          <input
            id={`${variant}-guests`}
            name="guests"
            inputMode="numeric"
            placeholder={book ? "Roughly is fine" : undefined}
          />
        </div>
        {/* Full width: its "several dates" switch and picked dates sit under it without leaving a hole */}
        <div className="col-span-full">
          <label htmlFor={`${variant}-date`}>Event date</label>
          <DatePicker id={`${variant}-date`} placeholder={book ? "Pick a date" : undefined} />
        </div>
        <div>
          <label htmlFor={`${variant}-start`}>Start time</label>
          <input id={`${variant}-start`} name="start" type="time" step={900} />
        </div>
        <div>
          <label htmlFor={`${variant}-end`}>End time</label>
          <input id={`${variant}-end`} name="end" type="time" step={900} />
        </div>
      </div>

      {book && (
        <div className={gap}>
          <label htmlFor={`${variant}-kind`}>{behind ? "What's the occasion?" : "What kind of event is it?"}</label>
          <input
            id={`${variant}-kind`}
            name="kind"
            placeholder={
              behind ? "Dinner party, birthday, holiday night in, something else" : "Wedding, birthday, work party, something else"
            }
          />
        </div>
      )}

      {behind ? (
        <div className={gap}>
          <label htmlFor="behind-favorites">What do you love to drink?</label>
          <textarea
            id="behind-favorites"
            name="favorites"
            className="block"
            rows={3}
            placeholder="Favorite spirits or cocktails, a drink that means something to you, anything you'd love to try."
          />
        </div>
      ) : (
        <div className={gap}>
          <label>What are you thinking for drinks?</label>
          <div className="choices">
            {drinkChoices(variant).map((c) => (
              <label className="choice" key={c.value}>
                <input type="radio" name="drinks" value={c.value} />
                <span>{c.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className={gap}>
        <label htmlFor={`${variant}-vibe`}>
          {behind
            ? "Where's home, and what's the vibe?"
            : book
              ? "Where is it, and what's the vibe?"
              : "Venue, and the vibe you're going for"}
        </label>
        <textarea
          id={`${variant}-vibe`}
          name="vibe"
          className="block"
          rows={book ? 4 : 3}
          placeholder={
            behind
              ? "Neighborhood, what you're celebrating, how you picture the night."
              : book
                ? "Venue or neighborhood, what you're celebrating, anything you already know you want."
                : undefined
          }
        />
      </div>

      <button
        className={`btn w-full ${book ? "mt-[8px] h-[60px] text-[18px]" : "mt-[24px]"}`}
        type="submit"
        disabled={pending}
      >
        {pending ? "Sending..." : "Send it over"}
      </button>
      <p
        ref={note}
        className={`note font-sans text-[15px] font-semibold ${book ? "mt-[16px]" : "mt-[14px]"}`}
        role="status"
        hidden={!result?.message}
      >
        {result?.message}
      </p>
    </form>
  );
}
