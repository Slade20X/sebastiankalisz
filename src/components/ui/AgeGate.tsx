import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Shield, X, Check, AlertTriangle, ArrowRight, Info } from 'lucide-react';

interface AgeGateProps {
  onVerified: () => void;
}

export default function AgeGate({ onVerified }: AgeGateProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [showUnderage, setShowUnderage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleYes = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsVisible(false);
      onVerified();
      setIsLoading(false);
    }, 600);
  };

  const handleNo = () => {
    setShowUnderage(true);
  };

  // ========================================
  // 🔽 ZMIENIONE - TERAZ ZAMYKA OKNO I POKAZUJE STRONĘ 🔽
  // ========================================
  const handleRedirect = () => {
    setIsVisible(false);
    onVerified(); // <-- TO SAMO CO PRZYCISK "TAK"
  };
  // ========================================

  // Blokada scrolla gdy okno jest widoczne
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-2xl"
        >
          {/* Tło z efektem gradientu */}
          <div className="absolute inset-0 bg-gradient-to-br from-void-950 via-void-900 to-neon-blue/5" />
          
          {/* Animowane kropki w tle */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-1 w-1 rounded-full bg-neon-blue/20"
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                }}
                animate={{
                  y: [null, -100, null],
                  opacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  duration: 3 + Math.random() * 4,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* PIERWSZE OKNO - pytanie o wiek */}
          {!showUnderage ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ 
                duration: 0.5, 
                ease: [0.22, 1, 0.36, 1],
                delay: 0.1
              }}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-neon-blue/30 bg-gradient-to-b from-void-800/90 to-void-900/95 p-8 shadow-2xl shadow-neon-blue/10 backdrop-blur-xl sm:p-12"
            >
              {/* Neonowy glow */}
              <div className="absolute -inset-20 -z-10 animate-pulse-glow bg-gradient-to-r from-neon-blue/10 to-neon-violet/10 blur-3xl" />

              {/* Górna linia gradientowa */}
              <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-neon-blue to-transparent opacity-60" />

              {/* Ikona tarczy */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.2, type: 'spring' }}
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-neon-blue/30 bg-neon-blue/10 shadow-lg shadow-neon-blue/20"
              >
                <Shield className="h-10 w-10 text-neon-blue" />
              </motion.div>

              {/* Tytuł */}
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 text-center text-3xl font-extrabold text-white sm:text-4xl"
              >
                Weryfikacja wieku
              </motion.h2>

              {/* Komunikat */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-3 text-center text-lg text-gray-300"
              >
                Czy masz ukończone <span className="font-bold text-neon-blue">18 lat</span>?
              </motion.p>

              {/* Informacja o treści */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500"
              >
                <AlertTriangle className="h-4 w-4" />
                <span>Strona zawiera treści dla dorosłych</span>
              </motion.div>

              {/* Przyciski */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                {/* Przycisk TAK */}
                <motion.button
                  onClick={handleYes}
                  disabled={isLoading}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-neon-blue to-primary-400 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-neon-blue transition-all duration-300 hover:shadow-[0_0_40px_rgba(31,136,255,0.5)] disabled:opacity-70 disabled:cursor-wait"
                >
                  {isLoading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white"
                      />
                      Sprawdzanie...
                    </>
                  ) : (
                    <>
                      <Check className="h-5 w-5" /> TAK, mam 18+
                    </>
                  )}
                </motion.button>

                {/* Przycisk NIE */}
                <motion.button
                  onClick={handleNo}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-4 text-sm font-bold uppercase tracking-wide text-gray-400 transition-all duration-300 hover:border-error-500/50 hover:bg-error-500/10 hover:text-error-400"
                >
                  <X className="h-5 w-5" /> NIE, mam mniej niż 18
                </motion.button>
              </motion.div>

              {/* Stopka */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-6 text-center text-xs text-gray-600"
              >
                Klikając "TAK" potwierdzasz, że masz ukończone 18 lat.
              </motion.p>
            </motion.div>
          ) : (
            /* DRUGIE OKNO - informacja dla niepełnoletnich */
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ 
                duration: 0.5, 
                ease: [0.22, 1, 0.36, 1]
              }}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-error-500/30 bg-gradient-to-b from-void-800/90 to-void-900/95 p-8 shadow-2xl shadow-error-500/10 backdrop-blur-xl sm:p-12"
            >
              {/* Neonowy glow - czerwony */}
              <div className="absolute -inset-20 -z-10 animate-pulse-glow bg-gradient-to-r from-error-500/10 to-warning-500/10 blur-3xl" />

              {/* Górna linia gradientowa - czerwona */}
              <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-error-500 to-transparent opacity-60" />

              {/* Ikona informacji */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.2, type: 'spring' }}
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-error-500/30 bg-error-500/10 shadow-lg shadow-error-500/20"
              >
                <Info className="h-10 w-10 text-error-400" />
              </motion.div>

              {/* Tytuł */}
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 text-center text-3xl font-extrabold text-white sm:text-4xl"
              >
                Jebać to
              </motion.h2>

              {/* Komunikat */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-3 text-center text-lg text-gray-300"
              >
                 Baw sie dobrze i pamiętaj <span className="font-bold text-error-400">JC</span>.
              </motion.p>

              {/* Dodatkowa informacja */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500"
              >
                <AlertTriangle className="h-4 w-4 text-warning-400" />
                <span>Zostaniesz przekierowany na bezpieczną stronę</span>
              </motion.div>

              {/* Przycisk PRZEJDŹ */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-8"
              >
                <motion.button
                  onClick={handleRedirect}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-error-500 to-warning-500 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-error-500/30 transition-all duration-300 hover:shadow-[0_0_40px_rgba(239,68,68,0.4)]"
                >
                  <ArrowRight className="h-5 w-5" /> Przejdź
                </motion.button>
              </motion.div>

              {/* Stopka */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-6 text-center text-xs text-gray-600"
              >
                Klikając "Przejdź" zostaniesz przekierowany na inną stronę.
              </motion.p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}