/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  return (
    <main className="w-full flex items-center justify-center py-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-5xl"
      >
        <TestimonialsSection />
      </motion.div>
    </main>
  );
}
