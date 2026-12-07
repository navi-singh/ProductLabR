import { Reveal } from '@/components/motion';
import { PopIcon } from './pros-cons-motion';

const ITEM_STAGGER_MS = 60;
const MAX_STAGGER_STEPS = 8;
const ICON_POP_OFFSET_MS = 120;

const itemDelay = (index: number) => Math.min(index, MAX_STAGGER_STEPS) * ITEM_STAGGER_MS;

interface ProsConsProps {
  pros?: string[];
  cons?: string[];
}

export function ProsCons({ pros, cons }: ProsConsProps) {
  if (!pros?.length && !cons?.length) return null;

  return (
    <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {pros && pros.length > 0 && (
        <div className="rounded-xl border border-neutral-200 border-t-[3px] border-t-success bg-white p-5">
          <h4 className="mb-3 font-display text-lg font-semibold text-neutral-900">
            Strengths
          </h4>
          <ul className="space-y-2.5">
            {pros.map((pro, i) => (
              <Reveal
                as="li"
                key={i}
                delay={itemDelay(i)}
                className="flex gap-2.5 text-[14px] leading-relaxed text-neutral-700"
              >
                <PopIcon
                  className="font-bold text-success"
                  delay={itemDelay(i) + ICON_POP_OFFSET_MS}
                >
                  ✓
                </PopIcon>
                <span>{pro}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      )}
      {cons && cons.length > 0 && (
        <div className="rounded-xl border border-neutral-200 border-t-[3px] border-t-error bg-white p-5">
          <h4 className="mb-3 font-display text-lg font-semibold text-neutral-900">
            Trade-offs
          </h4>
          <ul className="space-y-2.5">
            {cons.map((con, i) => (
              <Reveal
                as="li"
                key={i}
                delay={itemDelay(i)}
                className="flex gap-2.5 text-[14px] leading-relaxed text-neutral-700"
              >
                <PopIcon className="font-bold text-error" delay={itemDelay(i) + ICON_POP_OFFSET_MS}>
                  ×
                </PopIcon>
                <span>{con}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
