"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { profile } from "@/content/profile";

const VIDEO_SRC = "/videos/ronit-experience-skills.mp4";
const VIDEO_DOWNLOAD_NAME = "Ronit-Shah-Experience-Overview.mp4";
const DEFAULT_PLAYBACK_RATE = 1.15;

export function ProfileOverviewVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (el) {
      el.playbackRate = DEFAULT_PLAYBACK_RATE;
    }
  }, []);

  return (
    <section className="mt-12 overflow-hidden rounded-2xl border border-charcoal/10 bg-charcoal text-ivory">
      <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-lime">Overview</p>
          <h2 className="mt-3 font-heading text-2xl font-semibold sm:text-3xl">
            Experience & skills walkthrough
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ivory/80 sm:text-base">
            Voiced with your recording from Google Drive, synced to six slides (intro → experience with
            employer logos → skills → certifications → open source → contact). Exported at 1.25×; the player
            defaults to 1.15× so you can slow down with controls.
          </p>
          <p className="mt-4 text-xs text-ivory/60">
            Replace voice: update{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5">public/videos/ronit-voice-source.m4a</code>{" "}
            then <code className="rounded bg-white/10 px-1.5 py-0.5">npm run generate:profile-video</code>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/experience"
              className="rounded-lg bg-violet px-4 py-2 text-sm font-medium text-white hover:bg-violet/90"
            >
              Full experience
            </Link>
            <a
              href={profile.resumePath}
              download="Ronit-Shah-Resume.pdf"
              className="rounded-lg border border-lime/40 bg-lime/10 px-4 py-2 text-sm font-medium text-lime hover:bg-lime/20"
            >
              Download resume PDF
            </a>
            <a
              href={VIDEO_SRC}
              download={VIDEO_DOWNLOAD_NAME}
              className="rounded-lg border border-ivory/25 px-4 py-2 text-sm font-medium hover:bg-white/10"
            >
              Download overview video
            </a>
          </div>
        </div>
        <div className="relative aspect-video w-full bg-black lg:aspect-auto lg:min-h-[320px]">
          <video
            ref={videoRef}
            className="h-full w-full object-contain"
            controls
            playsInline
            preload="metadata"
            poster={profile.profileImage}
          >
            <source src={VIDEO_SRC} type="video/mp4" />
            Your browser does not support HTML5 video.{" "}
            <a href={VIDEO_SRC} className="text-lime underline" download={VIDEO_DOWNLOAD_NAME}>
              Download the overview
            </a>
            .
          </video>
        </div>
      </div>
    </section>
  );
}