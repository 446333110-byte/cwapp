import { useState } from 'react';
import { useCatCareStore } from '../store/catCareStore';
import { careTypeInfo, cats } from '../data/mockData';
import { CareType } from '../types';

export default function History() {
  const { records, users } = useCatCareStore();
  
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<CareType | 'all'>('all');

  const filteredRecords = records.filter(record => {
    if (selectedCat !== 'all' && record.catId !== selectedCat) return false;
    if (selectedType !== 'all' && record.type !== selectedType) return false;
    return true;
  });

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', { 
      year: 'numeric',
      month: 'long', 
      day: 'numeric',
      weekday: 'long'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  };

  const getUserName = (userId: string) => {
    return users.find(u => u.id === userId)?.name || '未知用户';
  };

  const getCatName = (catId: string) => {
    return cats.find(c => c.id === catId)?.name || '未知猫咪';
  };

  const groupedRecords = filteredRecords.reduce((groups, record) => {
    const dateKey = record.createdAt.toDateString();
    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(record);
    return groups;
  }, {} as Record<string, typeof filteredRecords>);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">历史记录</h1>
          <p className="text-gray-500 mt-1">查看所有护理记录历史</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">猫咪：</label>
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
            >
              <option value="all">全部猫咪</option>
              {cats.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">类型：</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as CareType | 'all')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
            >
              <option value="all">全部类型</option>
              {Object.values(careTypeInfo).map((info) => (
                <option key={info.type} value={info.type}>
                  {info.icon} {info.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {Object.keys(groupedRecords).length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <span className="text-4xl block mb-2">📝</span>
            <p className="text-gray-400">暂无符合条件的记录</p>
          </div>
        ) : (
          Object.keys(groupedRecords).sort((a, b) => new Date(b).getTime() - new Date(a).getTime()).map((dateKey) => {
            const dateRecords = groupedRecords[dateKey];
            const date = new Date(dateKey);
            return (
              <div key={dateKey} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-orange-50 to-purple-50 px-6 py-4 border-b border-gray-100">
                  <p className="font-medium text-gray-800">{formatDate(date)}</p>
                  <p className="text-sm text-gray-500 mt-1">共 {dateRecords.length} 条记录</p>
                </div>
                <div className="divide-y divide-gray-100">
                  {dateRecords.map((record) => {
                    const info = careTypeInfo[record.type];
                    return (
                      <div key={record.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition">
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
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
