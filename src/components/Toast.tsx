import { AnimatePresence, motion } from 'framer-motion';
import { Check, AlertCircle } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'error';
}

interface ToastProps {
  toast: ToastMessage | null;
}

export function Toast({ toast }: ToastProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 px-4"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2.5 rounded-full border border-zinc-700/80 bg-zinc-950/95 px-4 py-2.5 text-sm font-medium text-zinc-100 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-md"
          >
            {toast.tone === 'error' ? (
              <AlertCircle className="h-4 w-4 text-zinc-300" />
            ) : (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <Check className="h-3 w-3 stroke-[2.5]" />
              </span>
            )}
            <span className="whitespace-nowrap">{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
