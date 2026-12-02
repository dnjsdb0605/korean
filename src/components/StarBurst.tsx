import { AnimatePresence, motion } from 'motion/react';
import { Star } from 'lucide-react';

interface StarBurstProps {
  visible: boolean;
  label?: string;
}

const PARTICLES = [
  { id: 0, x: -78, y: -56, color: '#F59E0B', size: 12, delay: 0 },
  { id: 1, x: 76, y: -62, color: '#2563EB', size: 11, delay: 0.03 },
  { id: 2, x: -92, y: 12, color: '#EA580C', size: 10, delay: 0.05 },
  { id: 3, x: 92, y: 18, color: '#059669', size: 12, delay: 0.04 },
  { id: 4, x: -54, y: 74, color: '#F59E0B', size: 10, delay: 0.06 },
  { id: 5, x: 58, y: 70, color: '#2563EB', size: 11, delay: 0.02 },
  { id: 6, x: 0, y: -90, color: '#EA580C', size: 13, delay: 0.01 },
  { id: 7, x: 0, y: 84, color: '#059669', size: 10, delay: 0.07 },
];

export function StarBurst({ visible, label = '참 잘했어요!' }: StarBurstProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
          aria-live="polite"
        >
          <div className="relative flex flex-col items-center justify-center">
            {PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                animate={{
                  opacity: [1, 1, 0],
                  x: p.x,
                  y: p.y,
                  scale: [0.4, 1.2, 0.7],
                  rotate: [0, 140],
                }}
                transition={{ duration: 0.75, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                }}
                className="absolute rounded-full"
              />
            ))}

            <motion.div
              initial={{ scale: 0.4, opacity: 0, y: 16 }}
              animate={{ scale: [0.4, 1.14, 1], opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: -12 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-2 rounded-3xl border-2 border-amber-300 bg-white/95 px-7 py-5 shadow-xl"
            >
              <motion.div
                animate={{ rotate: [-10, 10, 0], scale: [1, 1.18, 1] }}
                transition={{ duration: 0.55 }}
                className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-500"
              >
                <Star className="h-11 w-11 fill-amber-400 text-amber-500" />
              </motion.div>
              <p className="font-display text-2xl text-slate-900">{label}</p>
              <p className="text-sm font-bold text-amber-600">별 1개 획득</p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
