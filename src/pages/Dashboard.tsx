import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCatCareStore } from '../store/catCareStore';
import { careTypeInfo } from '../data/mockData';
import { CareType } from '../types';
import AddRecordModal from '../components/AddRecordModal';

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { getTodayStats, getTodayRecords, cats, users } = useCatCareStore();
  
  const todayStats = getTodayStats();
  const todayRecords = getTodayRecords();

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  };

  const getUserName = (userId: string) => {
    return users.find(u => u.id === userId)?.name || '未知用户';
  };

  const getCatName = (catId: string) => {
    return cats.find(c => c.id === catId)?.name || '未知猫咪';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">今日概览</h1>
          <p className="text-gray-500 mt-1">
            {new Date().toLocaleDateString('zh-CN', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              weekday: 'long'
            })}
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-3 rounded-lg font-medium hover:from-orange-600 hover:to-pink-600 transition shadow-lg"
        >
          <Plus size={20} />
          <span>添加记录</span>
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {(Object.entries(careTypeInfo) as [CareType, typeof careTypeInfo[CareType]][]).map(([type, info]) => (
          <div
            key={type}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">{info.label}</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{todayStats[type]}</p>
              </div>
              <div className={`w-12 h-12 ${info.color} rounded-xl flex items-center justify-center`}>
                <span className="text-2xl">{info.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">今日护理记录</h2>
        {todayRecords.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <span className="text-4xl block mb-2">📝</span>
            <p>今日暂无护理记录</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-orange-500 hover:text-orange-600 mt-2 underline"
            >
              添加第一条记录
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {todayRecords.map((record) => {
              const info = careTypeInfo[record.type];
              return (
                <div
                  key={record.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${info.color} rounded-lg flex items-center justify-center`}>
                      <span className="text-xl">{info.icon}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">
                        {getCatName(record.catId)} · {info.label}
                      </p>
                      {record.notes && (
                        <p className="text-sm text-gray-500">{record.notes}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">{getUserName(record.userId)}</p>
                    <p className="text-sm font-medium text-gray-700">{formatTime(record.createdAt)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <AddRecordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
