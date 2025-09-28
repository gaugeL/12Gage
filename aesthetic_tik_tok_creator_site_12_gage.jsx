import React, { useEffect } from "react";

// 12Gage — Dark Aesthetic Creator Website
// Tech: React + Tailwind classes. Deploy on Netlify/Vercel.
// Focus: Guitar covers, brand collaborations, contact, merch.

export default function GageCreatorSite() {
  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://www.tiktok.com/embed.js";
    s.async = true;
    document.body.appendChild(s);
    return () => { try { document.body.removeChild(s); } catch {} };
  }, []);

  const socials = [
    { name: "TikTok", href: "https://www.tiktok.com/@gage_lemay" },
    { name: "Instagram", href: "https://www.instagram.com/unrealgrave/" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-zinc-100 selection:bg-fuchsia-500/30">
      <Header socials={socials} />
      <Hero />
      <SocialStrip socials={socials} />
      <Featured />
      <About />
      <CollabCTA />
      <MerchPreview />
      <Contact />
      <Footer />
    </div>
  );
}

function Header({ socials }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-black/30 backdrop-blur supports-[backdrop-filter]:bg-black/40">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="#" className="text-sm font-semibold tracking-wider text-zinc-100">12Gage</a>
        <div className="hidden items-center gap-6 text-sm md:flex">
          <a href="#featured" className="hover:opacity-80">Videos</a>
          <a href="#about" className="hover:opacity-80">About</a>
          <a href="#collab" className="hover:opacity-80">Collaborations</a>
          <a href="#merch" className="hover:opacity-80">Merch</a>
          <a href="#contact" className="hover:opacity-80">Contact</a>
        </div>
        <div className="flex items-center gap-2">
          {socials.map(s => (
            <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs hover:bg-white/10">
              {s.name} ↗
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-14 md:grid-cols-2 md:pt-24">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
          Dark, gritty <span className="bg-gradient-to-r from-fuchsia-400 via-purple-300 to-cyan-300 bg-clip-text text-transparent">guitar covers</span> & vocals.
        </h1>
        <p className="mt-4 max-w-prose text-zinc-300">
          I’m Gage (aka <span className="font-medium">12Gage</span>). I make alt/grunge-inspired guitar covers and sing. I’m open to
          brand collaborations — music gear, streetwear, lifestyle — and I plan to drop limited-run merch.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#collab" className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-black shadow-lg shadow-white/10 transition hover:scale-[1.01]">
            Partner with me
          </a>
          <a href="#featured" className="rounded-2xl border border-white/20 px-5 py-3 text-sm font-medium hover:bg-white/10">
            Watch clips
          </a>
        </div>
        <p className="mt-6 text-xs text-zinc-400">21 • Lincoln, NE • just trying to make it — follow the journey.</p>
      </div>
      <div className="relative">
        <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl">
          <img src="/profile.jpg" alt="Gage — 12Gage" className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}

function SocialStrip({ socials }) {
  return (
    <section className="mx-auto mt-16 max-w-6xl px-4">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {socials.map((s) => (
          <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="group rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
            <div className="flex items-center justify-between">
              <span className="font-medium">{s.name}</span>
              <span className="transition group-hover:translate-x-1">↗</span>
            </div>
            <p className="mt-1 text-xs text-zinc-400">{s.name === 'TikTok' ? '@gage_lemay' : '@unrealgrave'}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section id="featured" className="mx-auto mt-20 max-w-6xl px-4">
      <div className="mb-6 flex items-end justify-between">
        <h2 className="text-2xl font-semibold md:text-3xl">Featured Clips</h2>
        <a href="https://www.tiktok.com/@gage_lemay" target="_blank" rel="noreferrer" className="text-sm text-zinc-300 hover:underline">
          View all on TikTok
        </a>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-2">
          <blockquote className="tiktok-embed" cite="https://www.tiktok.com/@gage_lemay/video/1234567890" data-video-id="1234567890" />
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-2">
          <blockquote className="tiktok-embed" cite="https://www.tiktok.com/@gage_lemay/video/0987654321" data-video-id="0987654321" />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto mt-20 max-w-4xl px-4">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
        <h3 className="text-xl font-semibold md:text-2xl">About</h3>
        <p className="mt-3 text-zinc-300">
          I make guitar covers and sing — rooted in grunge and alternative. I also care about aesthetic & fashion (brands take note).
          I’m building from the ground up and documenting the journey. If you vibe with the sound, let’s make something dope.
        </p>
      </div>
    </section>
  );
}

function CollabCTA() {
  return (
    <section id="collab" className="mx-auto mt-20 max-w-5xl px-4">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 md:p-10">
        <h3 className="text-xl font-semibold md:text-2xl">Brand Collaborations</h3>
        <p className="mt-2 text-zinc-300">
          Looking to reach alt/grunge fans? I offer sponsored clips, product features, riffs written to brief,
          and affiliate slots. I keep it authentic and high-energy.
        </p>
        <a href="#contact" className="mt-6 inline-flex rounded-2xl bg-white px-5 py-3 text-sm font-medium text-black shadow hover:scale-[1.01]">Start a collab</a>
      </div>
    </section>
  );
}

function MerchPreview() {
  return (
    <section id="merch" className="mx-auto mt-20 max-w-6xl px-4">
      <h2 className="text-2xl font-semibold md:text-3xl">Merch (coming soon)</h2>
      <p className="mt-3 text-zinc-500">Preview merch here once ready. Link to Shopify, Printful, or Fourthwall.</p>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto mt-20 max-w-3xl px-4">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
        <h3 className="text-xl font-semibold md:text-2xl">Contact</h3>
        <p className="mt-2 text-sm text-zinc-400">Brands & collabs — use the form or email me directly at <a href="mailto:gagelemay@gmail.com" className="underline">gagelemay@gmail.com</a>.</p>
        <form name="contact" method="POST" data-netlify="true" className="mt-6 grid gap-4">
          <input type="hidden" name="form-name" value="contact" />
          <input className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none placeholder:text-zinc-500" name="name" placeholder="Your name" required />
          <input type="email" className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none placeholder:text-zinc-500" name="email" placeholder="Email" required />
          <textarea className="min-h-[140px] rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none placeholder:text-zinc-500" name="message" placeholder="Tell me about the collab / idea…" required />
          <button type="submit" className="rounded-2xl bg-gradient-to-r from-fuchsia-400 to-cyan-400 px-5 py-3 font-medium text-black shadow-lg transition hover:scale-[1.01]">Send</button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto my-16 max-w-6xl px-4 text-center text-xs text-zinc-500">
      © {new Date().getFullYear()} 12Gage • Built with ❤️ • <a className="hover:underline" href="#">Back to top</a>
    </footer>
  );
}
