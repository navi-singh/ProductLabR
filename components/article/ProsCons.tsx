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
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {pros && pros.length > 0 && (
        <div className="rounded-xl border border-green-200 bg-success-light p-4">
          <h4 className="mb-3 text-[12px] font-bold uppercase tracking-[0.08em] text-success">
            Strengths
          </h4>
          <ul className="space-y-2">
            {pros.map((pro, i) => (
              <Reveal
                as="li"
                key={i}
                delay={itemDelay(i)}
                className="flex gap-2 text-[13px] leading-relaxed text-neutral-700"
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
        <div className="rounded-xl border border-red-200 bg-error-light p-4">
          <h4 className="mb-3 text-[12px] font-bold uppercase tracking-[0.08em] text-error">
            Trade-offs
          </h4>
          <ul className="space-y-2">
            {cons.map((con, i) => (
              <Reveal
                as="li"
                key={i}
                delay={itemDelay(i)}
                className="flex gap-2 text-[13px] leading-relaxed text-neutral-700"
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
