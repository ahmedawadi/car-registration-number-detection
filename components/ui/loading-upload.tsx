"use client";

import { motion } from "framer-motion";

export function LoadingUpload() {
  return (
    <div className="flex flex-col items-center justify-center py-10 space-y-4">
      <motion.div
        className="w-16 h-16 rounded-xl bg-primary/20 backdrop-blur-md flex items-center justify-center"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
      >
        <motion.div
          className="w-8 h-8 rounded-full bg-primary"
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
        />
      </motion.div>

      <motion.p
        className="text-sm text-muted-foreground"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        Processing image...
      </motion.p>
    </div>
  );
}
