import { Home, ClipboardList, Cat, History, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCatCareStore } from '../store/catCareStore';

const navItems = [
  { path: '/', label: '首页', icon: Home },
  { path: '/records', label: '护理记录', icon: ClipboardList },
  { path: '/cats', label: '猫咪档案', icon: Cat },
  { path: '/history', label: '历史记录', icon: History },
];

export default function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, currentUser } = useCatCareStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center cursor-pointer" onClick={() => navigate('/')}>
              <span className="text-2xl mr-2">🐱</span>
              <span className="font-bold text-gray-800">猫咪护理</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
                      isActive
                        ? 'bg-orange-50 text-orange-600'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-gray-600">
              <span className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                {currentUser?.name?.charAt(0)}
              </span>
              <span className="text-sm">{currentUser?.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>

        <div className="md:hidden flex items-center justify-around pb-2 border-t border-gray-100 pt-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center space-y-1 px-4 py-2 rounded-lg transition ${
                  isActive
                    ? 'text-orange-600'
                    : 'text-gray-400'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
