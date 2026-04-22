import { Mail, X, GitBranch, ChevronRight } from 'lucide-react'

const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P'

const VIDEOS = {
  hero: `${CF}/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4`,
  about: `${CF}/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4`,
  cta: `${CF}/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4`,
  nft1: `${CF}/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4`,
  nft2: `${CF}/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4`,
  nft3: `${CF}/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4`,
}

const NFT_CARDS = [
  { video: VIDEOS.nft1, score: '8.7/10' },
  { video: VIDEOS.nft2, score: '9/10' },
  { video: VIDEOS.nft3, score: '8.2/10' },
]

const SocialIcons = ({ className = '' }: { className?: string }) => (
  <div className={`flex ${className}`}>
    {[Mail, X, GitBranch].map((Icon, i) => (
      <button
        key={i}
        className="liquid-glass rounded-[1rem] w-14 h-14 flex items-center justify-center hover:bg-white/10 transition-colors duration-200 text-cream/80 hover:text-cream"
      >
        <Icon size={20} />
      </button>
    ))}
  </div>
)

const SocialIconsVertical = ({ className = '' }: { className?: string }) => (
  <div className={`liquid-glass rounded-[0.5rem] sm:rounded-[1rem] lg:rounded-[1.25rem] flex flex-col ${className}`}>
    {[Mail, X, GitBranch].map((Icon, i, arr) => (
      <button
        key={i}
        className={`flex items-center justify-center hover:bg-white/10 transition-colors duration-200 text-cream/80 hover:text-cream
          w-[14vw] sm:w-[14.375rem] md:w-[10.78125rem] lg:w-[16.77rem]
          h-[14vw] sm:h-[14.375rem] md:h-[10.78125rem] lg:h-[5.5rem]
          ${i < arr.length - 1 ? 'border-b border-white/10' : ''}`}
      >
        <Icon size={20} />
      </button>
    ))}
  </div>
)

export default function App() {
  return (
    <div className="bg-background text-cream min-h-screen">
      {/* Texture overlay */}
      <div
        className="fixed inset-0 z-50 pointer-events-none"
        style={{
          backgroundImage: 'url(/texture.png)',
          backgroundSize: 'cover',
          mixBlendMode: 'lighten',
          opacity: 0.06,
        }}
      />

      {/* ── SECTION 1: HERO ───────────────────────────── */}
      <section className="relative w-full h-screen overflow-hidden rounded-b-[32px]">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={VIDEOS.hero}
          autoPlay loop muted playsInline
        />
        <div className="absolute inset-0 bg-background/20" />

        <div className="relative z-10 h-full flex flex-col max-w-[1831px] mx-auto px-5 sm:px-8 lg:px-14">
          {/* Header */}
          <div className="flex items-center justify-between pt-6 lg:pt-8">
            <span className="font-grotesk text-[16px] uppercase tracking-wide text-cream">
              Orbis.Nft
            </span>

            {/* Desktop Nav */}
            <nav className="hidden lg:block liquid-glass rounded-[28px] px-[52px] py-[24px]">
              <ul className="flex items-center gap-10">
                {['Homepage', 'Gallery', 'Buy NFT', 'FAQ', 'Contact'].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="font-grotesk text-[13px] uppercase text-cream hover:text-neon transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Desktop social — top right (hidden on mobile, shown as stacked) */}
            <div className="hidden lg:flex flex-col gap-3">
              {[Mail, X, GitBranch].map((Icon, i) => (
                <button
                  key={i}
                  className="liquid-glass rounded-[1rem] w-14 h-14 flex items-center justify-center hover:bg-white/10 transition-colors duration-200 text-cream/80 hover:text-cream"
                >
                  <Icon size={20} />
                </button>
              ))}
            </div>
          </div>

          {/* Hero content */}
          <div className="flex-1 flex flex-col justify-center lg:justify-end pb-16 lg:pb-24">
            <div className="relative lg:ml-32 max-w-[780px]">
              <h1 className="font-grotesk uppercase text-cream leading-[1.05] lg:leading-[1]
                text-[40px] sm:text-[60px] md:text-[75px] lg:text-[90px]">
                Beyond earth<br />
                and ( its ) familiar<br />
                boundaries
              </h1>
              {/* Cursive accent */}
              <span
                className="font-condiment text-neon absolute -right-4 sm:right-0 top-4
                  text-[24px] sm:text-[32px] md:text-[40px] lg:text-[48px]
                  -rotate-1 opacity-90"
                style={{ mixBlendMode: 'exclusion' }}
              >
                Nft collection
              </span>
            </div>

            {/* Mobile social icons */}
            <div className="lg:hidden mt-8">
              <SocialIcons className="gap-3" />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: ABOUT ──────────────────────────── */}
      <section className="relative w-full min-h-screen overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={VIDEOS.about}
          autoPlay loop muted playsInline
        />
        <div className="absolute inset-0 bg-background/30" />

        <div className="relative z-10 max-w-[1831px] mx-auto px-5 sm:px-8 lg:px-14 py-16 lg:py-24 flex flex-col justify-between min-h-screen">
          {/* Top row */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-0">
            {/* Left heading */}
            <div className="relative">
              <h2 className="font-grotesk uppercase text-cream leading-[1]
                text-[32px] sm:text-[45px] md:text-[55px] lg:text-[60px]">
                Hello!<br />
                I'm orbis
              </h2>
              <span
                className="font-condiment text-neon absolute -bottom-2 right-0 lg:-right-8
                  text-[36px] sm:text-[50px] md:text-[60px] lg:text-[68px]
                  rotate-[-2deg] opacity-90"
                style={{ mixBlendMode: 'exclusion' }}
              >
                Orbis
              </span>
            </div>

            {/* Right description */}
            <p className="font-mono text-[14px] lg:text-[16px] uppercase text-cream max-w-[266px] leading-relaxed">
              A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
            </p>
          </div>

          {/* Bottom row — decorative text */}
          <div className="flex flex-row justify-between mt-16 lg:mt-0">
            <div className="flex flex-col gap-6">
              {[0, 1].map((i) => (
                <p key={i} className="font-mono text-[12px] lg:text-[14px] uppercase text-[#010828] lg:text-cream lg:opacity-10 max-w-[266px] leading-relaxed">
                  A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
                </p>
              ))}
            </div>
            <div className="hidden lg:flex flex-col gap-6">
              {[0, 1].map((i) => (
                <p key={i} className="font-mono text-[14px] uppercase text-cream opacity-10 max-w-[266px] leading-relaxed">
                  A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: NFT GRID ───────────────────────── */}
      <section className="bg-background py-16 lg:py-24">
        <div className="max-w-[1831px] mx-auto px-5 sm:px-8 lg:px-14">
          {/* Header row */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 lg:mb-16">
            {/* Left heading */}
            <h2 className="font-grotesk uppercase text-cream leading-[1]
              text-[32px] sm:text-[45px] md:text-[55px] lg:text-[60px]">
              Collection of<br />
              <span className="ml-12 md:ml-24 lg:ml-32">
                <span className="font-condiment text-neon normal-case text-[36px] sm:text-[52px] md:text-[64px] lg:text-[72px]">Space</span>
                <span> objects</span>
              </span>
            </h2>

            {/* Right button */}
            <div className="flex flex-col items-start lg:items-end">
              <div className="flex items-end gap-2">
                <span className="font-grotesk text-[32px] sm:text-[45px] md:text-[55px] lg:text-[60px] uppercase leading-none">SEE</span>
                <div className="flex flex-col leading-none mb-1">
                  <span className="font-grotesk text-[20px] sm:text-[28px] md:text-[34px] lg:text-[36px] uppercase">ALL</span>
                  <span className="font-grotesk text-[20px] sm:text-[28px] md:text-[34px] lg:text-[36px] uppercase">CREATORS</span>
                </div>
              </div>
              <div className="w-full h-[6px] sm:h-[8px] lg:h-[10px] bg-neon mt-2 rounded-sm" />
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {NFT_CARDS.map(({ video, score }, i) => (
              <div
                key={i}
                className="liquid-glass rounded-[32px] p-[18px] hover:bg-white/10 transition-colors duration-300"
              >
                {/* Square video */}
                <div className="relative w-full pb-[100%] rounded-[24px] overflow-hidden">
                  <video
                    className="absolute inset-0 w-full h-full object-cover"
                    src={video}
                    autoPlay loop muted playsInline
                  />
                </div>

                {/* Overlay bar */}
                <div className="liquid-glass rounded-[20px] px-5 py-4 mt-3 flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[11px] text-cream/70 uppercase">Rarity Score:</p>
                    <p className="font-mono text-[16px] text-cream uppercase font-bold">{score}</p>
                  </div>
                  <button
                    className="w-12 h-12 rounded-full flex items-center justify-center
                      bg-gradient-to-br from-[#b724ff] to-[#7c3aed]
                      shadow-lg shadow-purple-500/50 hover:scale-110 transition-transform duration-200 flex-shrink-0"
                  >
                    <ChevronRight size={20} className="text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: CTA ────────────────────────────── */}
      <section className="relative w-full overflow-hidden">
        <video
          className="w-full h-auto block"
          src={VIDEOS.cta}
          autoPlay loop muted playsInline
        />

        {/* Overlay content */}
        <div className="absolute inset-0 flex items-center justify-end lg:pr-[20%] lg:pl-[15%] px-5 sm:px-8">
          <div className="relative text-right">
            {/* Cursive accent */}
            <span
              className="font-condiment text-neon absolute -top-6 sm:-top-8 -left-4 sm:-left-8
                text-[17px] sm:text-[28px] md:text-[45px] lg:text-[68px]
                opacity-90"
              style={{ mixBlendMode: 'exclusion' }}
            >
              Go beyond
            </span>

            {/* Main heading */}
            <h2 className="font-grotesk uppercase text-cream leading-[1]
              text-[16px] sm:text-[28px] md:text-[44px] lg:text-[60px]">
              <span className="block mb-4 sm:mb-6 md:mb-8 lg:mb-12">JOIN US.</span>
              REVEAL WHAT'S HIDDEN.<br />
              DEFINE WHAT'S NEXT.<br />
              FOLLOW THE SIGNAL.
            </h2>
          </div>
        </div>

        {/* Bottom-left social icons */}
        <div className="absolute left-[8%] bottom-[12%] sm:bottom-[14%] md:bottom-[16%] lg:bottom-[20%]">
          <SocialIconsVertical />
        </div>
      </section>
    </div>
  )
}
