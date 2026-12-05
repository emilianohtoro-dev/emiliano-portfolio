"use client";

import React from "react";
import { motion } from "framer-motion";

interface AlternatingTimelineProps<T> {
  items: T[];
  getKey: (item: T) => string;
  renderItem: (item: T, index: number) => React.ReactNode;
  immediate?: boolean;
}

export function AlternatingTimeline<T>({
  items,
  getKey,
  renderItem,
  immediate = false,
}: AlternatingTimelineProps<T>) {
  return (
    <div className="relative">
      {/* Central vertical spine */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-4 w-px bg-border md:left-1/2 md:-translate-x-px"
      />

      <div className="space-y-12">
        {items.map((item, index) => {
          const isRight = index % 2 === 1;
          return (
            <motion.div
              key={getKey(item)}
              initial={{ opacity: 0, y: 24 }}
              {...(immediate
                ? { animate: { opacity: 1, y: 0 } }
                : {
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: "some" },
                  })}
              transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.18) }}
              className="relative flex items-start"
            >
              {/* Timeline node dot */}
              <div
                aria-hidden="true"
                className="absolute top-6 left-4 z-10 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-primary bg-background shadow-[0_0_12px_rgba(37,99,235,0.55)] md:left-1/2"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </div>

              {/* Alternating column */}
              <div
                className={`w-full pl-12 md:w-1/2 ${
                  isRight
                    ? "md:ml-auto md:pl-12"
                    : "md:mr-auto md:pr-12 md:pl-0"
                }`}
              >
                {renderItem(item, index)}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
