import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PlusCircle, Save } from 'lucide-react';
import toast from 'react-hot-toast';

interface TransferFormProps {
    onAdd: (name: string, code: string, amount: number) => void;
}

const TransferForm: React.FC<TransferFormProps> = ({ onAdd }) => {
    const [name, setName] = useState('');
    const [code, setCode] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim()) {
            toast.error('يرجى إدخال الاسم');
            return;
        }

        const amountNum = parseFloat(amount);
        if (isNaN(amountNum) || amountNum <= 0) {
            toast.error('يرجى إدخال مبلغ صحيح أكبر من صفر');
            return;
        }

        onAdd(name, code, amountNum);

        // Reset form
        setName('');
        setCode('');
        setAmount('');
        toast.success('تمت الإضافة بنجاح');
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel"
            style={{ padding: '1.5rem', marginBottom: '2rem' }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <PlusCircle color="var(--primary)" />
                <h3 className="stat-label" style={{ marginBottom: 0 }}>إضافة تحويل جديد</h3>
            </div>

            <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    <div className="input-group">
                        <label className="input-label">الاسم (إجباري)</label>
                        <input
                            type="text"
                            className="input-field"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="مثال: أحمد محمد"
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">الكود (اختياري)</label>
                        <input
                            type="text"
                            className="input-field"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            placeholder="مثال: 12345"
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">المبلغ (إجباري)</label>
                        <input
                            type="number"
                            className="input-field"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0.00"
                            min="1"
                        />
                    </div>
                </div>

                <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" className="btn-primary">
                        <Save size={18} />
                        <span>حفظ التحويل</span>
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

export default TransferForm;
