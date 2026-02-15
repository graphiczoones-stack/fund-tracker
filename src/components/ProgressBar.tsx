import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
    current: number;
    total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
    const percentage = Math.min(100, Math.max(0, (current / total) * 100));

    return (
        <div className="progress-container">
            <div className="progress-labels">
                <span>نسبة التقدم</span>
                <span>{percentage.toFixed(1)}%</span>
            </div>

            <div className="progress-track">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="progress-fill"
                    style={{
                        background: 'linear-gradient(270deg, #22c55e 0%, #06b6d4 100%)',
                        boxShadow: '0 0 20px rgba(34, 197, 94, 0.4)'
                    }}
                >
                    {/* Shimmer effect */}
                    <motion.div
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="shimmer"
                    />
                </motion.div>
            </div>
        </div>
    );
};

export default ProgressBar;
