import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';

export function FaqSection() {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    FAQ_ITEMS.slice(0, 2).map((item) => item.id)
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="faq" className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-20">
          {/* Left Sticky Header */}
          <div className="lg:w-[400px] lg:shrink-0">
            <div className="lg:sticky lg:top-28">
              <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#C6F432] lg:text-xs">
                <span className="text-[#55555C]">04 /</span> FAQ
              </div>
              <h2 className="mt-3.5 text-[36px] leading-[1.03] font-semibold tracking-[-0.045em] text-[#EDEDED] sm:text-[46px] lg:mt-4 lg:text-[54px]">
                Engineering scope <span className="text-[#55555C]">&amp; collaboration.</span>
              </h2>
              <p className="mt-4 max-w-[360px] text-[15px] leading-[1.6] text-[#8A8A93]">
                Direct answers on hardware-to-cloud services, supported stacks, remote workflow,
                and open-source work.
              </p>
            </div>
          </div>

          {/* Right Single-Column Accordion List */}
          <div className="flex-1 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIds.includes(item.id);
              return (
                <details
                  key={item.id}
                  open={isOpen}
                  className="group rounded-2xl border border-[#1C1C1F] bg-[#0F0F10] transition-colors open:border-[#2A2A2E] hover:border-[#2A2A2E]"
                >
                  <summary
                    onClick={(e) => {
                      e.preventDefault();
                      toggleItem(item.id);
                    }}
                    className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-2xl p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C6F432] sm:p-6 [&::-webkit-details-marker]:hidden"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-[3px] w-5 shrink-0 font-mono text-[11px] text-[#C6F432]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-[16px] leading-[1.35] font-semibold tracking-[-0.02em] text-[#EDEDED] sm:text-[17px]">
                        {item.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className="mt-[3px] h-4 w-4 shrink-0 text-[#6B6B73] transition-transform duration-200 group-open:rotate-180 group-open:text-[#C6F432]"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="border-t border-[#18181B] px-5 pt-3.5 pb-5 pl-[52px] text-[14.5px] leading-[1.65] text-[#8A8A93] sm:px-6 sm:pb-6 sm:pl-[56px]">
                    {item.answer}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
