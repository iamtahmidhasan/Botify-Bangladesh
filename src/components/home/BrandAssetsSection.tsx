import * as motion from "motion/react-client";
import {
  Reveal,
  SegBarAnimate,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SPRING_TACTILE } from "@/components/motion/constants";

const BRAND_ASSETS = [
  {
    idx: "01",
    title: "What Is Botify — Community Series",
    sub: "Hero / About Overview · Google Drive",
    href: "https://drive.google.com/file/d/15DlPepsW6pdsKAIbaUZW2y6ufhuH4baI/view?usp=drivesdk",
  },
  {
    idx: "03",
    title: "Our Mission and Vision",
    sub: "Mission & Vision Section · Google Drive",
    href: "https://drive.google.com/file/d/1_CBwoUAsL7NkmD1N2hpZVaFV74vqFbOj/view?usp=drivesdk",
  },
  {
    idx: "04",
    title: "Classroom to Innovation — Robotic Arm",
    sub: "Robotic Arm / Lab Hero · Google Drive",
    href: "https://drive.google.com/file/d/1fTx0Yzy7isH_71rbvZ3Z8ru_cnkJsDPp/view?usp=drivesdk",
  },
  {
    idx: "05",
    title: "Ideas to Prototypes — Rover",
    sub: "Projects & Rover Showcase · Google Drive",
    href: "https://drive.google.com/file/d/14283_Hwf6tDEs6uxNaoGlQ6QDBK24ctm/view?usp=drivesdk",
  },
  {
    idx: "06",
    title: "Community and Leadership — Drone",
    sub: "Drone & Leadership Section · Google Drive",
    href: "https://drive.google.com/file/d/1k_-DA3v1LNJm79Jurv4_nMJKgRfdhb5H/view?usp=drivesdk",
  },
  {
    idx: "07",
    title: "Hands-On Engineering — PCB",
    sub: "Workshops & PCB Design · Google Drive",
    href: "https://drive.google.com/file/d/1mnAEIR8vX7CpoIaQxkyk-M518DKWRKfa/view?usp=drivesdk",
  },
  {
    idx: "08",
    title: "Innovation and Competition — Robot",
    sub: "Competitions Showcase · Google Drive",
    href: "https://drive.google.com/file/d/115dvjKKwAVI0w0Jf1K2p7LKKdwviDBny/view?usp=drivesdk",
  },
  {
    idx: "09",
    title: "Campus Network and Mentorship",
    sub: "Campus Network & Mentorship · Google Drive",
    href: "https://drive.google.com/file/d/1N6myHGMxlSCEBC2ZyS5rnHwU3ZCo37LE/view?usp=drivesdk",
  },
  {
    idx: "10",
    title: "Future-Ready Skills — Embedded",
    sub: "Embedded & IoT Skills · Google Drive",
    href: "https://drive.google.com/file/d/1XFZQLdj64Blwpu9JLg43Xh32mACqEomq/view?usp=drivesdk",
  },
  {
    idx: "TF",
    title: "Tech Fact — Neuromorphic AI Brain 20W",
    sub: "Tech Fact / Blog Spotlight · Google Drive",
    href: "https://drive.google.com/file/d/1ZcMyUzMQNq4u6oCLH96UyMI3Lx7OdJMe/view?usp=drivesdk",
  },
];

export function BrandAssetsSection() {
  return (
    <section id="assets" className="botify-section">
      <div className="wrap">
        <div className="relative mb-[42px]">
          <Reveal y={16}>
            <p className="font-display mb-[18px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
              <span className="chamfer-sm bg-[var(--navy)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                09
              </span>
              Brand Assets • <span className="bn">অফিশিয়াল মিডিয়া</span>
            </p>
            <h2 className="sec-heading">
              অফিশিয়াল<span className="block text-[var(--cobalt)]">ব্র্যান্ড ও মিডিয়া</span>
            </h2>
          </Reveal>
          <SegBarAnimate />
        </div>

        <StaggerContainer stagger={0.05} className="grid gap-3 min-[820px]:grid-cols-2">
          {BRAND_ASSETS.map((asset) => (
            <StaggerItem key={asset.idx} y={14}>
              <motion.a
                whileHover={{ y: -2, x: 2 }}
                whileTap={{ scale: 0.99 }}
                transition={SPRING_TACTILE}
                className="chamfer-sm group flex min-h-[72px] items-center gap-4 border border-[var(--seam)] bg-[var(--panel)] px-5 py-3.5 no-underline transition-colors hover:border-[var(--seam-cool)]"
                href={asset.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="chamfer-sm font-display flex-none bg-[var(--guard-dark)] px-2.5 py-[7px] text-[12.5px] font-extrabold tracking-[0.1em] text-white">
                  {asset.idx}
                </span>
                <span>
                  <span className="block text-[15.5px] leading-[1.4] font-semibold text-[var(--navy)] group-hover:text-[var(--cobalt)]">
                    {asset.title}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-[var(--muted-ink)]">
                    {asset.sub}
                  </span>
                </span>
                <span
                  className="ml-auto flex-none font-bold text-[var(--cobalt)] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </motion.a>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
