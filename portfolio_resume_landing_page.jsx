import { useEffect } from "react";
import { ExternalLink, Briefcase, Video, Link as LinkIcon } from "lucide-react";

export default function PortfolioResumePage() {
  useEffect(() => {
    const existingScript = document.querySelector('script[src="https://www.tiktok.com/embed.js"]');

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.tiktok.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
    } else {
      const tiktokWindow = window;
      if (typeof tiktokWindow?.tiktokEmbedLoad === "function") {
        tiktokWindow.tiktokEmbedLoad();
      }
    }
  }, []);

  const links = [
    {
      title: "Upwork Freelance Profile",
      description:
        "My freelance profile with editing experience, services, and portfolio background.",
      url: "https://www.upwork.com/freelancers/~01bed01fde53bb4fe2?mp_source=share",
      type: "Profile",
      icon: Briefcase,
    },
    {
      title: "Luxury Leasing Chicago TikTok",
      description:
        "TikTok account I edited and created content for. This is client-facing work tied to a real account.",
      url: "https://www.tiktok.com/@luxuryleasingchicago?is_from_webapp=1&sender_device=pc",
      type: "Client Account",
      icon: Video,
    },
  ];

  const tiktokVideo = {
    videoId: "7587438768341273911",
    profileUrl: "https://www.tiktok.com/@luxuryleasingchicago?refer=embed",
    videoUrl: "https://www.tiktok.com/@luxuryleasingchicago/video/7587438768341273911",
  };

  const localVideo = {
    title: "Apartment Tour Edit for Vanessa",
    description:
      "Edited and produced a short-form apartment tour for Vanessa's real estate TikTok channel, including footage assembly, pacing, and captions.",
    src: "sandbox:/mnt/data/craig vid.mp4",
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-zinc-500">
              Portfolio
            </p>
            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
              Video Editing Portfolio
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
              A simple portfolio page for showing my freelance profile, accounts
              I’ve edited for, and proof of published work. Everything important
              is visible here first, with direct links underneath.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-zinc-900 shadow-lg transition hover:-translate-y-0.5"
              >
                View Work
              </a>
              <a
                href="#links"
                className="rounded-2xl border border-zinc-700 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:border-zinc-500"
              >
                Open Links
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
              Quick Snapshot
            </p>
            <div className="mt-5 space-y-5 text-sm text-zinc-300">
              <div>
                <p className="text-zinc-500">Role</p>
                <p className="mt-1 text-base text-white">Video Editor / Content Editor</p>
              </div>
              <div>
                <p className="text-zinc-500">Focus</p>
                <p className="mt-1 text-base text-white">
                  Short-form editing, creator content, social media clips
                </p>
              </div>
              <div>
                <p className="text-zinc-500">Proof</p>
                <p className="mt-1 text-base text-white">
                  Linked client account + freelance profile
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-6 pb-10">
        <div className="mb-10 rounded-[2rem] border border-zinc-800 bg-zinc-900 p-6 shadow-xl">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
            Featured Video Project
          </p>
          <h2 className="mt-3 text-3xl font-semibold">Apartment Tour Edit for Vanessa</h2>
          <p className="mt-4 max-w-3xl leading-8 text-zinc-300">
            Edited and produced short-form apartment tour videos for Vanessa, a real estate agent, for use on her TikTok channel. I assembled the raw footage into polished vertical content, improved pacing, added captions, and structured the final edit to clearly showcase the property while keeping it engaging for social media viewers.
          </p>

          <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-zinc-800 bg-black shadow-lg">
            <video
              controls
              playsInline
              preload="metadata"
              className="w-full"
              src={localVideo.src}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
        <div className="mb-10 rounded-[2rem] border border-zinc-800 bg-zinc-900 p-6 shadow-xl">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
            Embedded Proof of Work
          </p>
          <h2 className="mt-3 text-3xl font-semibold">TikTok video embedded directly into the site</h2>
          <p className="mt-4 max-w-3xl leading-8 text-zinc-300">
            This uses TikTok’s actual embed format, so visitors can view the post inside your portfolio instead of just clicking away immediately.
          </p>

          <div className="mt-8 flex justify-center rounded-[1.5rem] border border-zinc-800 bg-zinc-950 p-4">
            <blockquote
              className="tiktok-embed"
              cite={tiktokVideo.videoUrl}
              data-video-id={tiktokVideo.videoId}
              style={{ maxWidth: 605, minWidth: 325 }}
            >
              <section>
                <a target="_blank" title="@luxuryleasingchicago" href={tiktokVideo.profileUrl} rel="noreferrer">
                  @luxuryleasingchicago
                </a>{" "}
                <a target="_blank" href={tiktokVideo.videoUrl} rel="noreferrer">
                  Watch embedded TikTok post
                </a>
              </section>
            </blockquote>
          </div>
        </div>
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
            Featured Work
          </p>
          <h2 className="mt-3 text-3xl font-semibold">Accounts and platforms tied to my editing</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[2rem] border border-zinc-800 bg-zinc-900 p-6 shadow-xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl border border-zinc-700 bg-zinc-950 p-3">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.15em] text-zinc-500">
                        {item.type}
                      </p>
                      <h3 className="mt-1 text-xl font-medium text-white">{item.title}</h3>
                    </div>
                  </div>
                </div>

                <p className="mt-5 leading-7 text-zinc-300">{item.description}</p>

                <div className="mt-6 rounded-[1.5rem] border border-dashed border-zinc-700 bg-zinc-950 p-5">
                  <p className="text-sm uppercase tracking-[0.15em] text-zinc-500">
                    Direct Link
                  </p>
                  <div className="mt-3 flex items-start gap-3 break-all text-zinc-200">
                    <LinkIcon className="mt-1 h-4 w-4 shrink-0 text-zinc-500" />
                    <span>{item.url}</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-zinc-900 transition hover:-translate-y-0.5"
                  >
                    Open Link
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="links" className="mx-auto max-w-6xl px-6 pb-20 pt-8">
        <div className="rounded-[2rem] border border-zinc-800 bg-zinc-900 p-7 shadow-xl">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">Why the embeds failed</p>
          <h2 className="mt-3 text-3xl font-semibold">Some sites block being shown inside other websites</h2>
          <p className="mt-4 max-w-3xl leading-8 text-zinc-300">
            Upwork still usually cannot be embedded as a full live page, but TikTok posts can work when you use TikTok’s official embed code instead of trying to iframe the whole profile. So the best setup is embedded TikTok posts plus clean proof links for everything else.
          </p>
        </div>
      </section>
    </div>
  );
}
