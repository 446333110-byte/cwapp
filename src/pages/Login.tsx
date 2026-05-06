import { useState } from 'react';
import { useCatCareStore } from '../store/catCareStore';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const { login, register } = useCatCareStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('请填写邮箱和密码');
      return;
    }

    if (isRegister && !name) {
      setError('请填写姓名');
      return;
    }

    let success = false;
    if (isRegister) {
      success = register(email, password, name);
      if (!success) setError('该邮箱已注册');
    } else {
      success = login(email, password);
      if (!success) setError('邮箱或密码错误（演示密码：123456）');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-white to-purple-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🐱</div>
          <h1 className="text-2xl font-bold text-gray-800">猫咪护理记录</h1>
          <p className="text-gray-500 mt-2">记录每一份关爱</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                placeholder="请输入姓名"
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
              placeholder="请输入邮箱"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
              placeholder="请输入密码（演示密码：123456）"
            />
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-lg font-medium hover:from-orange-600 hover:to-pink-600 transition shadow-lg"
          >
            {isRegister ? '注册' : '登录'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-orange-500 hover:text-orange-600 font-medium"
          >
            {isRegister ? '已有账号？点击登录' : '没有账号？点击注册'}
          </button>
        </div>

        <div className="mt-8 text-center text-sm text-gray-400">
          <p>演示账号：</p>
          <p>user1@example.com / 123456</p>
          <p>user2@example.com / 123456</p>
        </div>
      </div>
    </div>
  );
}
