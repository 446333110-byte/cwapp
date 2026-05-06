import { useState } from 'react';
import { X } from 'lucide-react';
import { useCatCareStore } from '../store/catCareStore';
import { careTypeInfo } from '../data/mockData';
import { CareType } from '../types';

interface AddRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddRecordModal({ isOpen, onClose }: AddRecordModalProps) {
  const { cats, addRecord } = useCatCareStore();
  const [selectedCat, setSelectedCat] = useState('');
  const [selectedType, setSelectedType] = useState<CareType>('feeding');
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    if (!selectedCat) return;
    addRecord(selectedCat, selectedType, notes || undefined);
    setSelectedCat('');
    setSelectedType('feeding');
    setNotes('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">添加护理记录</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">选择猫咪</label>
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
            >
              <option value="">请选择猫咪</option>
              {cats.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">护理类型</label>
            <div className="grid grid-cols-4 gap-2">
              {(Object.values(careTypeInfo) as typeof careTypeInfo[CareType][]).map((info) => (
                <button
                  key={info.type}
                  onClick={() => setSelectedType(info.type)}
                  className={`flex flex-col items-center space-y-1 p-3 rounded-lg border-2 transition ${
                    selectedType === info.type
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <span className="text-2xl">{info.icon}</span>
                  <span className="text-xs text-gray-600">{info.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">备注（可选）</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent transition resize-none"
              rows={3}
              placeholder="添加备注..."
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={!selectedCat}
            className={`w-full py-3 rounded-lg font-medium transition ${
              selectedCat
                ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white hover:from-orange-600 hover:to-pink-600'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            添加记录
          </button>
        </div>
      </div>
    </div>
  );
}
