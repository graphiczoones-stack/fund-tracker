import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Transaction } from '../utils/storage';
import { formatCurrency } from '../utils/format';
import { Trash2 } from 'lucide-react';

interface TransferListProps {
    transactions: Transaction[];
    onDelete?: (id: string) => void;
    isAdmin?: boolean;
}

const TransferList: React.FC<TransferListProps> = ({ transactions, onDelete, isAdmin = false }) => {
    return (
        <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '2rem' }}>
            <h3 className="stat-label" style={{ marginBottom: '1rem' }}>سجل التحويلات</h3>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>الاسم</th>
                            <th>الكود</th>
                            <th>المبلغ</th>
                            <th>التاريخ</th>
                            {isAdmin && <th>إجراءات</th>}
                        </tr>
                    </thead>
                    <tbody>
                        <AnimatePresence>
                            {transactions.map((t) => (
                                <motion.tr
                                    key={t.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <td><span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{t.name}</span></td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{t.code || '-'}</td>
                                    <td style={{ color: t.amount > 0 ? 'var(--success)' : 'var(--danger)', fontWeight: 700 }}>
                                        {formatCurrency(t.amount)}
                                    </td>
                                    <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                        {new Date(t.date).toLocaleDateString('ar-EG')}
                                    </td>
                                    {isAdmin && onDelete && (
                                        <td>
                                            <button
                                                onClick={() => onDelete(t.id)}
                                                className="btn-danger"
                                                title="حذف"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    )}
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                        {transactions.length === 0 && (
                            <tr>
                                <td colSpan={isAdmin ? 5 : 4} className="text-center" style={{ padding: '2rem', color: 'var(--text-muted)' }}>
                                    لا توجد تحويلات حتى الآن
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TransferList;
