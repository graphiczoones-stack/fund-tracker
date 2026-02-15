import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import ProgressBar from '../components/ProgressBar';
import StatCard from '../components/StatCard';
import { getTransactions, calculateTotal } from '../utils/storage';
import { Target, Banknote } from 'lucide-react';

const GOAL_AMOUNT = 8000;

const PublicPage: React.FC = () => {
    const [totalCollected, setTotalCollected] = useState(0);

    useEffect(() => {
        const transactions = getTransactions();
        setTotalCollected(calculateTotal(transactions));

        // Auto-refresh every 30 seconds to keep it live without reload
        const interval = setInterval(() => {
            const current = getTransactions();
            setTotalCollected(calculateTotal(current));
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    const remaining = Math.max(0, GOAL_AMOUNT - totalCollected);

    return (
        <Layout>
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2 gradient-text">تتبع حملة التبرعات</h1>
                <p className="text-secondary text-sm">ساهم معنا للوصول إلى الهدف</p>
            </div>

            <div className="stats-grid">
                <StatCard
                    label="المبلغ المجمع"
                    value={totalCollected}
                    color="var(--success)"
                    icon={<Banknote size={24} />}
                />
                <StatCard
                    label="المتبقي"
                    value={remaining}
                    color="var(--text-muted)"
                    icon={<Target size={24} />}
                />
            </div>

            <ProgressBar current={totalCollected} total={GOAL_AMOUNT} />

            <div className="text-center mt-8 text-secondary text-sm">
                <p>الهدف الكلي: <strong>{GOAL_AMOUNT.toLocaleString()} ج.م</strong></p>
            </div>
        </Layout>
    );
};

export default PublicPage;
