import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import TransferForm from '../components/TransferForm';
import TransferList from '../components/TransferList';
import StatCard from '../components/StatCard';
import { getTransactions, addTransaction, calculateTotal } from '../utils/storage';
import type { Transaction } from '../utils/storage';
import { Download, LogOut, Lock } from 'lucide-react';
import * as XLSX from 'xlsx';
import toast from 'react-hot-toast';

const ADMIN_PASSWORD = "admin"; // Change this for production

const AdminPage: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    useEffect(() => {
        const isAuth = sessionStorage.getItem('isAdminAuth');
        if (isAuth === 'true') {
            setIsAuthenticated(true);
            loadData();
        }
    }, []);

    const loadData = () => {
        setTransactions(getTransactions());
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            sessionStorage.setItem('isAdminAuth', 'true');
            loadData();
            toast.success('تم تسجيل الدخول بنجاح');
        } else {
            toast.error('كلمة المرور غير صحيحة');
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        sessionStorage.removeItem('isAdminAuth');
        setPassword('');
    };

    const handleAddTransaction = (name: string, code: string, amount: number) => {
        const newTransaction: Transaction = {
            id: Date.now().toString(),
            name,
            code,
            amount,
            date: new Date().toISOString()
        };

        addTransaction(newTransaction); // Save to storage
        loadData(); // Refresh state
    };

    // Delete transaction logic could be added to utils if needed, 
    // for now we'll just reload as we don't have delete in storage utils yet.
    // Wait, I didn't verify delete in utils. I need to add removeItem logic?
    // I only added addTransaction. I'll implement a helper here or update utils.
    // Actually, I'll update transactions state directly and save back.

    const handleDelete = (id: string) => {
        if (!window.confirm('هل أنت متأكد من الحذف؟')) return;

        const current = getTransactions();
        const updated = current.filter(t => t.id !== id);
        localStorage.setItem('fund_transactions', JSON.stringify(updated));
        setTransactions(updated);
        toast.success('تم الحذف');
    };

    const handleExport = () => {
        const data = transactions.map(t => ({
            الاسم: t.name,
            الكود: t.code,
            المبلغ: t.amount,
            التاريخ: new Date(t.date).toLocaleDateString('ar-EG'),
            الوقت: new Date(t.date).toLocaleTimeString('ar-EG')
        }));

        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "التحويلات");
        XLSX.writeFile(wb, "fund_report.xlsx");
        toast.success('تم تحميل التقرير');
    };

    if (!isAuthenticated) {
        return (
            <Layout>
                <div className="flex flex-col items-center justify-center" style={{ minHeight: '50vh' }}>
                    <div className="glass-panel p-8 w-full max-w-md text-center">
                        <Lock size={48} className="mx-auto mb-4 text-cyan-400" />
                        <h2 className="text-2xl font-bold mb-6">لوحة التحكم</h2>
                        <form onSubmit={handleLogin} className="flex flex-col gap-4">
                            <input
                                type="password"
                                className="input-field text-center"
                                placeholder="كلمة المرور"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button type="submit" className="btn-primary justify-center">
                                دخول
                            </button>
                        </form>
                    </div>
                </div>
            </Layout>
        );
    }

    const total = calculateTotal(transactions);

    return (
        <Layout>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">لوحة الإدارة</h2>
                <div className="flex gap-4">
                    <button onClick={handleExport} className="btn-secondary flex items-center gap-2">
                        <Download size={16} />
                        تصدير Excel
                    </button>
                    <button onClick={handleLogout} className="btn-danger flex items-center gap-2">
                        <LogOut size={16} />
                        خروج
                    </button>
                </div>
            </div>

            <div className="stats-grid">
                <StatCard label="عدد التحويلات" value={transactions.length} />
                <StatCard label="الإجمالي" value={total} color="var(--success)" />
            </div>

            <TransferForm onAdd={handleAddTransaction} />

            <TransferList
                transactions={transactions}
                isAdmin={true}
                onDelete={handleDelete}
            />
        </Layout>
    );
};

export default AdminPage;
