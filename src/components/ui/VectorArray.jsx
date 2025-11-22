import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function VectorArray({ vector, labels, showLabels = false }) {
    return (
        <div className="flex flex-col gap-1">
            <div className="flex gap-1 overflow-x-auto pb-2">
                {vector.map((val, idx) => {
                    // Color mapping: -1 (red) to 0 (white) to 1 (blue)
                    const intensity = Math.abs(val);
                    const colorClass = val < 0
                        ? `bg-red-500`
                        : `bg-blue-500`;

                    return (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            className="flex flex-col items-center gap-1 min-w-[3rem]"
                        >
                            <div
                                className={cn(
                                    "w-10 h-10 rounded-md flex items-center justify-center text-xs font-mono text-white shadow-sm transition-all hover:scale-110",
                                    colorClass
                                )}
                                style={{ opacity: 0.3 + (intensity * 0.7) }}
                                title={`Value: ${val}`}
                            >
                                {val.toFixed(2)}
                            </div>
                            {showLabels && labels && (
                                <span className="text-[10px] text-slate-500 rotate-45 origin-left translate-y-2 w-16 truncate">
                                    {labels[idx]}
                                </span>
                            )}
                        </motion.div>
                    );
                })}
            </div>
            <div className="text-xs text-slate-400 mt-2 font-mono">
                [{vector.map(v => v.toFixed(3)).join(', ')}]
            </div>
        </div>
    );
}
