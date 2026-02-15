import React, { useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { formatCurrency } from '../utils/format';

interface StatCardProps {
    label: string;
    value: number;
    icon?: React.ReactNode;
    color?: string; // CSS color string
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, color }) => {
    // Spring animation for number counting
    const springValue = useSpring(0, { stiffness: 50, damping: 15 });
    const displayValue = useTransform(springValue, (latest) => formatCurrency(Math.floor(latest)));

    useEffect(() => {
        springValue.set(value);
    }, [value, springValue]);

    return (
        <div className="stat-card">
            <h3 className="stat-label">{label}</h3>
            <motion.div
                className="stat-value"
                style={{ color: color || 'var(--text-primary)' }}
            >
                {displayValue}
            </motion.div>
            {icon && <div className="stat-icon">{icon}</div>}
        </div>
    );
};

export default StatCard;
