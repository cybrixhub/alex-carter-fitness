"use client";

import { BookOpen, X } from "lucide-react";
import { useRef } from "react";
import { buttonClass } from "./Button";

/** "Read a sample" — a native modal dialog with an original excerpt. */
export function SampleDialog() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className={buttonClass("ghost")}>
        <BookOpen className="h-4 w-4" aria-hidden="true" />
        <span>Read a Sample</span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="sample-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto max-h-[88svh] w-[min(720px,calc(100vw-2rem))] overflow-y-auto bg-ivory p-0 text-ink backdrop:bg-ink/80 backdrop:backdrop-blur-sm open:animate-[fade-up_0.5s_cubic-bezier(0.16,1,0.3,1)]"
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-line-dark bg-ivory px-6 py-4 md:px-10">
          <p className="eyebrow text-ink/60">Sample · Chapter 04</p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="grid h-10 w-10 place-items-center border border-ink/20 transition-colors hover:bg-ink hover:text-ivory"
            aria-label="Close sample"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <article className="px-6 py-10 md:px-14 md:py-14">
          <p className="eyebrow text-sage">Built Different — Alex Carter</p>
          <h2 id="sample-title" className="display mt-4 text-[clamp(2.4rem,6vw,4rem)]">
            Discipline Over Motivation
          </h2>
          <div className="mt-8 space-y-5 text-[1.05rem] leading-[1.75] text-ink/80">
            <p>
              <span className="display float-left mr-3 mt-1 text-[4.2rem] leading-[0.8] text-ink">M</span>
              otivation is a wonderful guest. It arrives without warning, fills the room with energy, and makes
              everything feel possible. Then it leaves — usually on a cold Tuesday morning when the alarm goes off and
              the bed is warm.
            </p>
            <p>
              Most people build their training around that guest. They wait for it, chase it, try to summon it with
              playlists and quotes. And when it does not show up, they decide they are not the kind of person who
              trains consistently.
            </p>
            <p>
              Discipline works differently. It does not ask how you feel. It is a decision made in advance, a promise
              you keep to yourself precisely because you knew there would be days when you would rather not.
            </p>
            <blockquote className="serif border-l-2 border-ink py-1 pl-5 text-[1.6rem] leading-snug text-ink">
              Motivation gets you started once. Discipline gets you there on the days you would rather not go.
            </blockquote>
            <p>
              The good news: discipline is not a personality trait. It is a system. Lay your kit out the night before.
              Put the session in your calendar like a meeting you cannot move. Make the first five minutes so easy you
              cannot say no. Small, boring, repeatable actions — that is where every strong body and every strong mind
              is built.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line-dark pt-6">
            <p className="text-[0.8rem] text-ink/55">Fictional demo excerpt written for this concept site.</p>
            <a href="#contact" onClick={() => dialog.current?.close()} className={buttonClass("ink")}>
              <span>Get the Book</span>
            </a>
          </div>
        </article>
      </dialog>
    </>
  );
}
