import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
            onComplete?.();
          }, 120);
          return 100;
        }
        return prev + 20;
      });
    }, 55);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="sr-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <motion.div
            className="loader-mandala"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
            aria-hidden="true"
          >
            ☸
          </motion.div>
          <h1>STYLERACK</h1>
          <p>HERITAGE WEAVES • KANCHIPURAM</p>
          <div className="loader-track">
            <div
              className="loader-progress"
              style={{ width: `${progress}%`, transition: "width 0.1s linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
