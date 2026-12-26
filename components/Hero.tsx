import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { PixelCat, PixelCursor } from "./PixelSprites";
import { PostSummary } from "../lib/posts";

type HeroProps = {
  latestPost?: PostSummary | null;
};

export default function Hero({ latestPost }: HeroProps) {
  const router = useRouter();
  const basePath = router?.basePath || "";

  return (
    <section
      id="hero"
      className="grid grid-cols-1 md:grid-cols-[1fr_224px] gap-8 items-start pt-6 pb-2 w-full"
    >
      {/* Left: Intro, Quick Menu & Latest Writeup */}
      <div className="flex flex-col items-start min-w-0">
        <div className="inline-flex items-center gap-2.5 text-muted font-pixel text-[11px] uppercase tracking-wider mb-5">
          <PixelCat className="w-7 h-5 text-accent" />
          <span>mom look i on the internet (˶˃ ᵕ ˂˶)</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.25] text-text-color">
          <span className="block text-accent mb-2">Hiiie :3</span>
          <span className="block">I&apos;m Satvik</span>
        </h1>

        <p className="mt-5 font-mono text-sm sm:text-base text-text-color leading-relaxed max-w-xl">
          Second year CS student. Tech enjoyer. I build random stuff, mess
          around on CachyOS, and poke at security until things break.
        </p>

        <div className="mt-5 flex flex-wrap gap-2 font-pixel text-[11px] uppercase">
          <span className="px-2.5 py-1 bg-accent-secondary text-text-color border-2 border-border-strong font-bold">
            cachyos btw
          </span>
          <span className="px-2.5 py-1 bg-bg-2 text-text-color border-2 border-border-strong">
            open to hackathons
          </span>
          <span className="px-2.5 py-1 bg-bg-2 text-muted border-2 border-border-strong">
            learning go
          </span>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-5 font-pixel text-xs uppercase">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-text-color hover:text-accent"
          >
            <PixelCursor className="w-2 h-2.5 text-accent" />
            <span>read blog</span>
          </Link>
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-1.5 text-muted hover:text-accent"
          >
            <PixelCursor className="w-2 h-2.5 text-accent hidden group-hover:inline-block" />
            <span>projects</span>
          </Link>
          <a
            href={`${basePath}/Satvik-Resume.pdf`}
            download
            className="group inline-flex items-center gap-1.5 text-muted hover:text-accent"
          >
            <PixelCursor className="w-2 h-2.5 text-accent hidden group-hover:inline-block" />
            <span>resume.pdf</span>
          </a>
        </div>

        {/* Bottom-left card to balance right column height */}
        {latestPost ? (
          <Link
            href={`/blog/${latestPost.slug}`}
            className="group gb-panel w-full p-4 mt-7 hover:bg-bg-2 block"
          >
            <div className="flex items-center justify-between gap-2 font-pixel text-[10px] text-muted uppercase">
              <span className="inline-flex items-center gap-1.5 text-accent">
                <PixelCursor className="w-2 h-2.5 text-accent hidden group-hover:inline-block" />
                <span>latest blog</span>
              </span>
              {latestPost.date && <span>{latestPost.date}</span>}
            </div>
            <p className="mt-1.5 font-pixel text-xs sm:text-sm text-text-color group-hover:text-accent">
              {latestPost.title}
            </p>
            {latestPost.description && (
              <p className="mt-1 font-mono text-xs text-muted line-clamp-2 leading-relaxed">
                {latestPost.description}
              </p>
            )}
          </Link>
        ) : (
          <div className="gb-panel w-full p-4 mt-7 font-mono text-xs text-muted">
            <span className="block font-pixel text-[10px] text-accent uppercase mb-1.5">
              currently
            </span>
            <p className="text-text-color">
              50+ browser tabs open · building CLI tools &amp; poking at security
            </p>
          </div>
        )}
      </div>

      {/* Right: Curated Colored ASCII Mascot Card & Webring */}
      <div className="flex flex-col gap-4 w-full max-w-[224px]">
        <div className="gb-panel-alt">
          <div className="bg-bg-1 text-text-color border-b-2 border-border-strong px-2.5 py-1 flex items-center justify-between font-pixel text-[10px] uppercase tracking-wider">
            <span>chiyo_ascii.png</span>
            <span className="inline-block w-2 h-2 bg-accent animate-pixel-blink" />
          </div>
          <div className="p-2 bg-[#101510] flex justify-center">
            <Image
              src="/chiyo-ascii.png"
              alt="Chiyo-chan colored ASCII art"
              width={652}
              height={680}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
          <div className="px-3 py-2 border-t-2 border-border-strong font-mono text-[11px] text-muted leading-snug text-center">
            sleep-deprived even after sleeping 10 hours
          </div>
        </div>

        <div className="gb-panel p-3 flex flex-col items-center gap-2 text-center">
          <span className="font-pixel text-[10px] text-muted uppercase tracking-wider">
            backdoors webring
          </span>
          <a
            href="https://webring-vit.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/button-88x31-shimmer.gif"
              alt="VIT Webring"
              width={88}
              height={31}
              className="block [image-rendering:pixelated]"
            />
          </a>
          <div className="flex items-center gap-2.5 font-pixel text-[10px] text-muted uppercase">
            <a
              href="https://webring-vit.vercel.app/redirect?from=satvik&dir=prev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              &lt; prev
            </a>
            <span>/</span>
            <a
              href="https://webring-vit.vercel.app/random"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              rand
            </a>
            <span>/</span>
            <a
              href="https://webring-vit.vercel.app/redirect?from=satvik&dir=next"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              next &gt;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
