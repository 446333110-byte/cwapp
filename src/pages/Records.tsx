import { useState } from 'react';
import { Plus, Trash2, Edit3, X, Check } from 'lucide-react';
import { useCatCareStore } from '../store/catCareStore';
import { careTypeInfo, cats } from '../data/mockData';
import { CareRecord, CareType } from '../types';
import AddRecordModal from '../components/AddRecordModal';

export default function Records() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<CareRecord | null>(null);
  const [editNotes, setEditNotes] = useState('');
  const { records, deleteRecord, updateRecord, users } = useCatCareStore();

  const formatTime = (date: Date) => {
    return date.toLocaleString('zh-CN', { 
      month: '2-digit', 
      day: '2-digit',
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getUserName = (userId: string) => {
    return users.find(u => u.id === userId)?.name || '未知用户';
  };

  const getCatName = (catId: string) => {
    return cats.find(c => c.id === catId)?.name || '未知猫咪';
  };

  const handleEdit = (record: CareRecord) => {
    setEditingRecord(record);
    setEditNotes(record.notes || '');
  };

  const saveEdit = () => {
    if (editingRecord) {
      updateRecord(editingRecord.id, { notes: editNotes || undefined });
      setEditingRecord(null);
      setEditNotes('');
    }
  };

  const cancelEdit = () => {
    setEditingRecord(null);
    setEditNotes('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">护理记录</h1>
          <p className="text-gray-500 mt-1">所有护理记录列表</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-3 rounded-lg font-medium hover:from-orange-600 hover:to-pink-600 transition shadow-lg"
        >
          <Plus size={20} />
          <span>添加记录</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">猫咪</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">类型</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">备注</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">操作人</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">时间</th>
                <th className="px-6 py-4 text-center text-sm font-medium text-gray-600">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {records.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    <span className="text-4xl block mb-2">📝</span>
                    <p>暂无护理记录</p>
                  </td>
                </tr>
              ) : (
                records.map((record) => {
                  const info = careTypeInfo[record.type];
                  return (
                    <tr key={record.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl">🐱</span>
                          <span className="font-medium text-gray-800">{getCatName(record.catId)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${info.color} text-white`}>
                          <span>{info.icon}</span>
                          <span>{info.label}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {editingRecord?.id === record.id ? (
                          <input
                            type="text"
                            value={editNotes}
                            onChange={(e) => setEditNotes(e.target.value)}
                            className="px-3 py-1 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                          />
                        ) : (
                          <span className="text-gray-600">{record.notes || '-'}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{getUserName(record.userId)}</td>
                      <td className="px-6 py-4 text-gray-600">{formatTime(record.createdAt)}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center space-x-2">
                          {editingRecord?.id === record.id ? (
                            <>
                              <button
                                onClick={saveEdit}
                                className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition"
                              >
                                <Check size={18} />
                              </button>
                              <button
                                onClick={cancelEdit}
                                className="p-2 text-gray-500 hover:bg-gray-50 rounded-lg transition"
                              >
                                <X size={18} />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => handleEdit(record)}
                                className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition"
                              >
                                <Edit3 size={18} />
                              </button>
                              <button
                                onClick={() => deleteRecord(record.id)}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                              >
                                <Trash2 size={18} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AddRecordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
