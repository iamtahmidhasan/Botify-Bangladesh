"use client";

import { Reveal } from "@/components/motion/MotionPrimitives";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="botify-footer">
      <div className="wrap">
        <Reveal y={18}>
          <div className="chamfer mb-11 overflow-hidden border border-[rgba(203,213,225,0.3)] bg-[var(--navy-2)] p-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/asset-6.jpg"
              alt="Botify Bangladesh — Nationwide Polytechnic Robotics Network banner"
              className="chamfer-sm h-auto w-full"
            />
          </div>
        </Reveal>

        <div className="grid gap-[38px] min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)]">
          <div>
            <a
              className="chamfer-sm inline-flex flex-none items-center border border-[rgba(203,213,225,0.3)] bg-[var(--navy)] py-[5px] pr-3 pl-2 no-underline"
              href="#top"
              aria-label="Botify Bangladesh — back to top"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/asset-1.png"
                alt="Botify Bangladesh"
                className="h-[54px] w-auto object-contain"
              />
            </a>
            <p className="mt-[19px] max-w-[410px] text-[15px] text-[#CBD5E1]">
              <span className="bn">
                সারাদেশের পলিটেকনিক শিক্ষার্থীদের জন্য ১০০% অরাজনৈতিক ও সম্পূর্ণ ফ্রি রোবটিক্স,
                ইলেকট্রনিক্স ও প্র্যাকটিক্যাল ইঞ্জিনিয়ারিং কমিউনিটি।
              </span>
            </p>
            <p className="font-display mt-[21px] flex items-center gap-3.5 text-[13px] font-semibold tracking-[0.15em] text-[var(--sky)] uppercase">
              Learn • Build • Lead
            </p>
          </div>

          <div>
            <h4 className="font-display mb-[15px] text-[11.5px] font-semibold tracking-[0.15em] text-[#94A3B8] uppercase">
              Navigation
            </h4>
            <ul className="m-0 grid list-none gap-0.5 p-0">
              <li>
                <a
                  href="#about"
                  className="inline-flex min-h-10 items-center py-1.5 text-[15px] font-semibold text-[#CBD5E1] no-underline hover:text-[var(--sky)]"
                >
                  About · Vision &amp; Mission
                </a>
              </li>
              <li>
                <a
                  href="#pillars"
                  className="inline-flex min-h-10 items-center py-1.5 text-[15px] font-semibold text-[#CBD5E1] no-underline hover:text-[var(--sky)]"
                >
                  Core Pillars
                </a>
              </li>
              <li>
                <a
                  href="#programs"
                  className="inline-flex min-h-10 items-center py-1.5 text-[15px] font-semibold text-[#CBD5E1] no-underline hover:text-[var(--sky)]"
                >
                  Core Programs
                </a>
              </li>
              <li>
                <a
                  href="#campuses"
                  className="inline-flex min-h-10 items-center py-1.5 text-[15px] font-semibold text-[#CBD5E1] no-underline hover:text-[var(--sky)]"
                >
                  Campus Network
                </a>
              </li>
              <li>
                <a
                  href="#conduct"
                  className="inline-flex min-h-10 items-center py-1.5 text-[15px] font-semibold text-[#CBD5E1] no-underline hover:text-[var(--sky)]"
                >
                  Code of Conduct
                </a>
              </li>
              <li>
                <a
                  href="#assets"
                  className="inline-flex min-h-10 items-center py-1.5 text-[15px] font-semibold text-[#CBD5E1] no-underline hover:text-[var(--sky)]"
                >
                  Brand Assets
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display mb-[15px] text-[11.5px] font-semibold tracking-[0.15em] text-[#94A3B8] uppercase">
              Official Channels
            </h4>
            <ul className="m-0 grid list-none gap-0.5 p-0">
              <li>
                <a
                  href="mailto:botifybd@gmail.com"
                  className="inline-flex min-h-10 items-center py-1.5 text-[15px] font-semibold break-all text-[#CBD5E1] no-underline hover:text-[var(--sky)]"
                >
                  botifybd@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://docs.google.com/document/d/1jtxAm8HtdDNwGT6hBXCS6FHRunbZqpuLUv6dLil0-Gs/edit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center py-1.5 text-[15px] font-semibold text-[#CBD5E1] no-underline hover:text-[var(--sky)]"
                >
                  Member Guide (Google Docs)
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/botifybd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center py-1.5 text-[15px] font-semibold text-[#CBD5E1] no-underline hover:text-[var(--sky)]"
                >
                  facebook.com/botifybd
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/botifybd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center py-1.5 text-[15px] font-semibold text-[#CBD5E1] no-underline hover:text-[var(--sky)]"
                >
                  instagram.com/botifybd
                </a>
              </li>
              <li>
                <a
                  href="https://botifybd.store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center py-1.5 text-[15px] font-semibold text-[#CBD5E1] no-underline hover:text-[var(--sky)]"
                >
                  botifybd.store
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-[46px] flex flex-wrap gap-x-[26px] gap-y-2.5 border-t border-[rgba(203,213,225,0.22)] pt-[23px] text-[13.5px] text-[#94A3B8]">
          <span>
            © {year} Botify Bangladesh · <span className="bn">বটিফাই বাংলাদেশ</span>
          </span>
          <span className="bn">রোবটিক্স শিখি, একসাথে গড়ি।</span>
          <span className="ml-auto">Nationwide Polytechnic Robotics Network</span>
        </div>
      </div>
    </footer>
  );
}
