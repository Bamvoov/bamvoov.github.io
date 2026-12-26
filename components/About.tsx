"use client";

import Image from "next/image";
import Link from "next/link";

const STACK = ["Python", "C++", "TypeScript", "Next.js", "Go", "React", "SQL"];

export default function About() {
  return (
    <section id="about" className="mt-12 w-full">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="font-pixel text-sm uppercase tracking-wider text-text-color whitespace-nowrap">
          01. About
        </h2>
        <span className="h-0.5 flex-1 bg-border-strong" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_196px] gap-8 items-start">
        <div>
          <p className="font-mono text-sm sm:text-base text-text-color leading-relaxed">
            I like making things for the internet, recently got into
            cybersecurity and I&apos;m kinda loving it. I also drop occasional
            writeups on my{" "}
            <Link
              href="/blog"
              className="text-accent font-semibold underline decoration-2 underline-offset-4 hover:bg-accent hover:text-accent-fg px-0.5"
            >
              blog
            </Link>{" "}
            (still a bad writer btw).
          </p>

          <div className="mt-5">
            <span className="block font-pixel text-[10px] text-muted uppercase tracking-wider mb-2">
              stack
            </span>
            <div className="flex flex-wrap gap-2">
              {STACK.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 border-2 border-border-strong bg-bg-2 font-pixel text-[11px] text-text-color"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 gb-panel p-3.5 font-mono text-xs text-muted">
            <span className="block font-pixel text-[10px] text-accent uppercase mb-2">
              system // notes
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5">
              <span>
                <strong className="text-text-color">os:</strong> cachyos
              </span>
              <span>
                <strong className="text-text-color">wm:</strong> niri
              </span>
              <span>
                <strong className="text-text-color">shell:</strong> zsh
              </span>
              <span>
                <strong className="text-text-color">term:</strong> kitty
              </span>
              <span>
                <strong className="text-text-color">tabs:</strong> 50+
              </span>
              <span>
                <strong className="text-text-color">code:</strong> works xD
              </span>
            </div>
          </div>
        </div>

        <div className="gb-panel-alt w-full max-w-[196px]">
          <div className="bg-bg-1 text-text-color border-b-2 border-border-strong px-2.5 py-1 flex items-center justify-between font-pixel text-[10px] uppercase">
            <span>squirtle_ascii.png</span>
            <span className="inline-block w-2 h-2 bg-accent animate-pixel-blink" />
          </div>
          <div className="p-2 bg-[#101510]">
            <Image
              src="/squirtle-ascii.png"
              alt="Squirtle colored ASCII art"
              width={652}
              height={662}
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="px-2.5 py-1.5 border-t-2 border-border-strong font-pixel text-[10px] text-muted flex justify-between uppercase">
            <span>vit cs</span>
            <span>yr 02</span>
          </div>
        </div>
      </div>
    </section>
  );
}
