import * as motion from "motion/react-client";
import { buttonVariants } from "@/components/ui/button";
import { Reveal, SegBarAnimate } from "@/components/motion/MotionPrimitives";
import { SPRING_TACTILE } from "@/components/motion/constants";

export function StoreEcosystemSection() {
  return (
    <section id="store" className="botify-section">
      <div className="wrap">
        <Reveal y={20}>
          <motion.div
            whileHover={{ y: -3 }}
            transition={SPRING_TACTILE}
            className="plate cool guard grid items-center gap-[26px] px-[30px] py-9 min-[900px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[900px]:p-11"
          >
            <div>
              <p className="font-display mb-[18px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
                <span className="chamfer-sm bg-[var(--cobalt)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                  07
                </span>
                Hardware &amp; Kits Ecosystem
              </p>
              <h2 className="sec-heading !text-[clamp(28px,4.6vw,40px)]">
                কম্পোনেন্ট ও কিট<span className="block text-[var(--cobalt)]">শিক্ষার্থীদের জন্য</span>
              </h2>
              <SegBarAnimate />
              <p className="mt-[18px] max-w-[700px] text-[17px] text-[var(--muted-ink)]">
                Student robotics components, project kits &amp; campus group-buy portal — the
                hardware ecosystem that supports Botify Bangladesh campus builds.
              </p>
            </div>

            <div className="grid justify-items-start gap-[17px] min-[900px]:justify-items-end min-[900px]:text-right">
              <p className="font-display text-[clamp(27px,5vw,40px)] font-extrabold tracking-[0.01em] break-words text-[var(--cobalt)]">
                botifybd.store
              </p>
              <p className="max-w-[350px] text-[15px] text-[var(--muted-ink)]">
                Components and project kits for hands-on robotics learning across the campus network.
              </p>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_TACTILE}
                className={buttonVariants({ variant: "default" })}
                href="https://botifybd.store"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit botifybd.store
              </motion.a>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
