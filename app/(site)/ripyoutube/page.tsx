import type { Metadata } from "next";
import { ProductArt } from "@/components/ProductArt";
import { Container, Eyebrow } from "@/components/Section";
import { ripyoutubeDownload } from "@/lib/products";

export const metadata: Metadata = {
  title: "ripyoutube",
  description: "A free Chrome extension that saves YouTube and Reddit videos as video or audio, made on your own computer.",
};

const code = "rounded-md bg-accent-mist px-1.5 py-0.5 text-[0.95em] font-medium text-ink";

const steps = [
  {
    title: "Download and unzip",
    body: "Extract the .zip into a folder you plan to keep. Chrome runs the extension from that folder, so deleting it removes the extension.",
  },
  {
    title: "Turn on Developer mode",
    body: (
      <>
        Type <span className={code}>chrome://extensions</span> into the address bar, then switch on Developer mode in
        the top right corner.
      </>
    ),
  },
  {
    title: "Load the folder",
    body: "Click Load unpacked and choose the folder you extracted. It’s the one with manifest.json in it.",
  },
  {
    title: "Save a video",
    body: "Play a YouTube video, or open a Reddit post with a video. When the toolbar icon turns teal, click it, pick a format, and click Download.",
  },
];

const details = [
  {
    title: "Formats",
    body: "Video saves as MP4 or WebM, at the resolutions YouTube offers. Audio saves as MP3, M4A or Opus. Reddit videos save as MP4, MP3 or M4A.",
  },
  {
    title: "What’s in the file",
    body: "Title, artist, artwork, description, chapters, captions and timed lyrics, whenever they’re available for that video. Reddit videos carry the post’s title, poster, subreddit, text, date and link.",
  },
  {
    title: "What it can’t save",
    body: "Live streams, copy-protected videos, and anything played on music.youtube.com. For songs, it offers to open the same track on youtube.com. On Reddit, it saves videos uploaded to Reddit itself, but not videos in comments.",
  },
  {
    title: "Updates",
    body: "Extensions installed this way don’t update themselves. If YouTube or Reddit changes something and downloads stop working, check here for a newer version.",
  },
];

export default function RipyoutubePage() {
  return (
    <Container className="py-20 md:py-32">
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <Eyebrow>Free Chrome extension</Eyebrow>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">ripyoutube</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            Save a YouTube or Reddit video as video or audio. The file is made on your own computer, with the details
            saved inside it. YouTube videos keep their artwork, lyrics, chapters and captions when they have them.
          </p>
          <a
            href={ripyoutubeDownload}
            download
            className="mt-10 inline-block rounded-full bg-accent px-7 py-3.5 font-medium text-white transition-colors hover:bg-accent-deep"
          >
            Download for Chrome
          </a>
          <p className="mt-4 text-sm text-ink-muted">Version 0.3.0 · .zip, 393 KB · Needs Chrome 120 or newer on a computer</p>
        </div>
        <div className="flex items-center justify-center rounded-3xl bg-accent-mist px-6 py-12 md:px-10">
          <ProductArt slug="ripyoutube" />
        </div>
      </div>

      <section id="install" className="mt-24 scroll-mt-8 md:mt-32">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Install it</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted">
          The Chrome Web Store doesn&apos;t accept YouTube downloaders, so you add this one by hand.
        </p>
        <ol className="mt-10 grid gap-6 md:grid-cols-2">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-3xl bg-paper p-8 md:p-10">
              <span className="text-sm font-medium tabular-nums text-accent-ink">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 md:mt-32">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Good to know</h2>
        <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {details.map((d) => (
            <div key={d.title}>
              <h3 className="text-xl font-semibold tracking-tight">{d.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-muted">{d.body}</p>
            </div>
          ))}
          <div id="privacy" className="scroll-mt-8">
            <h3 className="text-xl font-semibold tracking-tight">Privacy</h3>
            <p className="mt-3 leading-relaxed text-ink-muted">
              Your files and download history stay on your computer, and nothing is sent to Workpool. To find timed
              lyrics, it sends a song&apos;s title, artist, album and length to lrclib.net and lrc.red. You can turn
              that off in Settings.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Your responsibility</h3>
            <p className="mt-3 leading-relaxed text-ink-muted">
              Downloading is against YouTube&apos;s terms of service, Reddit&apos;s terms restrict it too, and copyright still applies to what you save.
              Stick to videos you own or have permission to keep. ripyoutube isn&apos;t affiliated with YouTube,
              Google or Reddit.
            </p>
          </div>
        </div>
      </section>
    </Container>
  );
}
