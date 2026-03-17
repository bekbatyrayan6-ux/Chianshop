import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { collection, getDocs, query, orderBy, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { Lead } from '../../types';
import { CheckCircle2, Trash2, Phone, MessageSquare, Clock } from 'lucide-react';
import { Navigate } from 'react-router-dom';

const ADMIN_EMAIL = 'bekbatyrayan6@gmail.com';

export default function AdminLeads({ user }: { user: User | null }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  if (!user || user.email !== ADMIN_EMAIL) {
    return <Navigate to="/admin" replace />;
  }

  useEffect(() => {
    if (!user) return;
    fetchLeads();
  }, [user]);

  const fetchLeads = async () => {
    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    setLeads(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lead)));
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    await updateDoc(doc(db, 'leads', id), { status });
    fetchLeads();
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Удалить эту заявку?')) {
      await deleteDoc(doc(db, 'leads', id));
      fetchLeads();
    }
  };

  if (!user) return null;

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-neutral">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter uppercase">Заявки</h1>
          <p className="text-black/40">Управляйте входящими запросами и обращениями клиентов.</p>
        </div>

        <div className="bg-white rounded-[40px] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-neutral/50 text-[10px] uppercase tracking-widest font-bold text-black/40">
                  <th className="px-10 py-4">Клиент</th>
                  <th className="px-10 py-4">Контакт</th>
                  <th className="px-10 py-4">Тип</th>
                  <th className="px-10 py-4">Статус</th>
                  <th className="px-10 py-4">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-neutral/30 transition-colors">
                    <td className="px-10 py-8">
                      <div className="font-bold text-lg">{lead.name}</div>
                      <div className="text-xs text-black/40 flex items-center mt-1">
                        <Clock size={12} className="mr-1" />
                        {lead.createdAt?.toDate ? lead.createdAt.toDate().toLocaleString() : 'Только что'}
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <div className="flex items-center space-x-3">
                        <span className="font-medium">{lead.phone}</span>
                        <a 
                          href={`https://wa.me/${lead.phone.replace(/\D/g, '')}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="p-2 bg-green-50 text-green-600 rounded-full hover:bg-green-600 hover:text-white transition-all"
                        >
                          <MessageSquare size={16} />
                        </a>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <span className="bg-neutral px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        {lead.type === 'calculation' ? 'Расчет' : 'Контакт'}
                      </span>
                    </td>
                    <td className="px-10 py-8">
                      <select 
                        value={lead.status}
                        onChange={(e) => updateStatus(lead.id, e.target.value)}
                        className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border-none focus:ring-2 focus:ring-accent transition-all cursor-pointer ${
                          lead.status === 'new' ? 'bg-accent/10 text-accent' : 'bg-green-100 text-green-600'
                        }`}
                      >
                        <option value="new">Новая</option>
                        <option value="contacted">Связались</option>
                        <option value="closed">Закрыта</option>
                      </select>
                    </td>
                    <td className="px-10 py-8">
                      <button 
                        onClick={() => handleDelete(lead.id)}
                        className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {leads.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-10 py-32 text-center text-black/40">
                      Заявок пока нет. Ваш маркетинг ждет!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
