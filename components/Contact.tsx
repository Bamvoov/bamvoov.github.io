"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/router";
import { PixelCheck, PixelCursor } from "./PixelSprites";

const SOCIAL_LINKS = [
  {
    label: "github",
    handle: "Bamvoov",
    href: "https://github.com/Bamvoov",
  },
  {
    label: "linkedin",
    handle: "satvik-srivastava",
    href: "https://www.linkedin.com/in/satvik-srivastava-5163012a5/",
  },
  {
    label: "instagram",
    handle: "@satvik_.s",
    href: "https://www.instagram.com/satvik_.s/",
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const basePath = router?.basePath || "";

  const handleCopyEmail = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText("satvikxyz33@gmail.com");
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="mt-12 w-full">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="font-pixel text-sm uppercase tracking-wider text-text-color whitespace-nowrap">
          03. Contact
        </h2>
        <span className="h-0.5 flex-1 bg-border-strong" />
        <span className="font-pixel text-[10px] text-muted uppercase tracking-wider whitespace-nowrap">
          say hi :3
        </span>
      </div>

      <div className="gb-panel-alt p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_152px_1fr] gap-8 items-start">
          {/* Links */}
          <div className="space-y-3 font-mono text-sm">
            <span className="block font-pixel text-[10px] text-muted uppercase tracking-wider mb-3">
              links
            </span>

            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 py-1 border-b border-bg-3 hover:border-accent"
              >
                <span className="inline-flex items-center gap-2 font-pixel text-xs text-text-color group-hover:text-accent uppercase">
                  <PixelCursor className="w-2 h-2.5 text-accent hidden group-hover:inline-block" />
                  <span>{item.label}</span>
                </span>
                <span className="text-xs text-muted group-hover:text-text-color">
                  {item.handle}
                </span>
              </a>
            ))}

            <button
              type="button"
              onClick={handleCopyEmail}
              className="group w-full flex items-center justify-between gap-2 py-1 border-b border-bg-3 hover:border-accent text-left cursor-pointer bg-transparent"
            >
              <span className="inline-flex items-center gap-2 font-pixel text-xs text-text-color group-hover:text-accent uppercase">
                <PixelCursor className="w-2 h-2.5 text-accent hidden group-hover:inline-block" />
                <span>email</span>
              </span>
              {copied ? (
                <span className="inline-flex items-center gap-1.5 font-pixel text-[11px] text-accent">
                  <PixelCheck className="w-3 h-3" />
                  <span>copied!</span>
                </span>
              ) : (
                <span className="text-xs text-muted group-hover:text-text-color">
                  satvikxyz33@gmail.com
                </span>
              )}
            </button>
          </div>

          {/* Curated Colored ASCII Pengu Frame */}
          <div className="flex justify-center md:self-center">
            <div className="border-2 border-border-strong bg-[#101510] p-2">
              <Image
                src="/pengu-ascii.png"
                alt="Pengu colored ASCII art"
                width={572}
                height={734}
                className="w-32 h-auto object-contain"
              />
            </div>
          </div>

          {/* Availability & Resume */}
          <div className="font-mono text-xs sm:text-sm space-y-3">
            <span className="block font-pixel text-[10px] text-muted uppercase tracking-wider mb-3">
              status
            </span>

            <div className="grid grid-cols-[88px_1fr] gap-y-2 text-xs sm:text-sm">
              <span className="font-pixel text-[10px] text-muted uppercase self-center">
                tz:
              </span>
              <span className="text-text-color">Asia/Kolkata (IST)</span>

              <span className="font-pixel text-[10px] text-muted uppercase self-center">
                reply:
              </span>
              <span className="text-text-color">usually instant</span>

              <span className="font-pixel text-[10px] text-muted uppercase self-center">
                open to:
              </span>
              <span className="text-text-color">
                hackathons / collabs / tech chats
              </span>
            </div>

            <div className="pt-3">
              <a
                href={`${basePath}/SatvikSrivastavaResume.pdf`}
                download
                className="inline-block px-3 py-2 border-2 border-border-strong bg-accent text-accent-fg font-pixel text-xs uppercase hover:bg-text-color hover:text-bg-1"
              >
                download resume.pdf
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
