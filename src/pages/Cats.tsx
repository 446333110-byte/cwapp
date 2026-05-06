import { useState } from 'react';
import { Plus, Edit3, X, Check, Trash2 } from 'lucide-react';
import { useCatCareStore } from '../store/catCareStore';
import { careTypeInfo } from '../data/mockData';
import { Cat } from '../types';

export default function Cats() {
  const { cats, getRecordsByCat } = useCatCareStore();
  
  const [editingCat, setEditingCat] = useState<Cat | null>(null);
  const [editForm, setEditForm] = useState({ name: '', color: '', breed: '' });

  const handleEdit = (cat: Cat) => {
    setEditingCat(cat);
    setEditForm({ name: cat.name, color: cat.color, breed: cat.breed });
  };

  const handleInputChange = (field: 'name' | 'color' | 'breed', value: string) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  const cancelEdit = () => {
    setEditingCat(null);
    setEditForm({ name: '', color: '', breed: '' });
  };

  const getCatStats = (catId: string) => {
    const records = getRecordsByCat(catId);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayRecords = records.filter(r => r.createdAt >= today);
    
    const stats: Record<string, number> = {};
    Object.values(careTypeInfo).forEach(info => {
      stats[info.type] = todayRecords.filter(r => r.type === info.type).length;
    });
    
    return { total: records.length, today: todayRecords.length, stats };
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">猫咪档案</h1>
          <p className="text-gray-500 mt-1">三只可爱的小猫咪</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cats.map((cat) => {
          const stats = getCatStats(cat.id);
          return (
            <div key={cat.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
              <div className="relative h-48 bg-gradient-to-br from-orange-100 to-purple-100 flex items-center justify-center">
                <span className="text-8xl">🐱</span>
                <div className="absolute top-3 right-3 flex space-x-1">
                  <button
                    onClick={() => handleEdit(cat)}
                    className="p-2 bg-white/80 hover:bg-white rounded-lg shadow-sm transition"
                  >
                    <Edit3 size={16} className="text-gray-600" />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                {editingCat?.id === cat.id ? (
                  <div className="space-y-3 mb-4">
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                    />
                    <input
                      type="text"
                      value={editForm.color}
                      onChange={(e) => handleInputChange('color', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                    />
                    <input
                      type="text"
                      value={editForm.breed}
                      onChange={(e) => handleInputChange('breed', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                    />
                    <div className="flex space-x-2">
                      <button
                        onClick={cancelEdit}
                        className="flex-1 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition"
                      >
                        取消
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                      >
                        保存
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-gray-800">{cat.name}</h2>
                    <p className="text-gray-500 text-sm mt-1">
                      {cat.color} · {cat.breed}
                    </p>
                  </>
                )}

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-orange-500">{stats.total}</p>
                      <p className="text-xs text-gray-500">总记录</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-500">{stats.today}</p>
                      <p className="text-xs text-gray-500">今日记录</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 grid grid-cols-4 gap-2">
                    {Object.values(careTypeInfo).map((info) => (
                      <div key={info.type} className="text-center p-2 bg-gray-50 rounded-lg">
                        <span className="text-lg">{info.icon}</span>
                        <p className="text-xs font-medium text-gray-700 mt-1">{stats.stats[info.type]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
