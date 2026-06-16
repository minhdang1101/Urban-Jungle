import React, { useState } from 'react';
import { Eye, EyeOff, Save } from 'lucide-react';

const PasswordTab = ({ currentUser }) => {
  const [passwords, setPasswords] = useState({
    current: '',
    newPass: '',
    confirmPass: ''
  });
  const [showPass, setShowPass] = useState(false);

  const isSocialLogin = currentUser?.provider === 'google' || currentUser?.provider === 'facebook';

  if (isSocialLogin) {
    return (
      <div className="animate-in fade-in zoom-in duration-300">
        <h2 className="text-xl font-bold text-gray-800 mb-6 pb-4 border-b">Change Password</h2>
        <div className="p-4 bg-yellow-50 text-yellow-800 rounded-lg border border-yellow-200">
          <p>You are logged in via <strong>{currentUser.provider}</strong>. You cannot change your password here.</p>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (passwords.newPass !== passwords.confirmPass) {
      alert("New passwords do not match!");
      return;
    }
    console.log("Change pass:", passwords);
    alert("Password changed successfully!");
  };

  return (
    <div className="animate-in fade-in zoom-in duration-300">
      <h2 className="text-xl font-bold text-gray-800 mb-6 pb-4 border-b">Change Password</h2>
      <form onSubmit={handleSubmit} className="max-w-md">

        {/* Mật khẩu cũ */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
          <input
            type="password"
            name="current"
            required
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-md border border-gray-300 focus:outline-none focus:border-[#6A9739]"
          />
        </div>

        {/* Mật khẩu mới & Confirm */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
            <input
              type={showPass ? "text" : "password"}
              name="newPass"
              required
              minLength={6}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-md border border-gray-300 focus:outline-none focus:border-[#6A9739]"
            />
            <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-10 text-gray-400 hover:text-gray-600">
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
            <input
              type="password"
              name="confirmPass"
              required
              onChange={handleChange}
              className={`w-full px-4 py-2.5 rounded-md border focus:outline-none ${passwords.newPass && passwords.confirmPass && passwords.newPass !== passwords.confirmPass ? 'border-red-500' : 'border-gray-300 focus:border-[#6A9739]'}`}
            />
            {passwords.newPass && passwords.confirmPass && passwords.newPass !== passwords.confirmPass && (
              <p className="text-red-500 text-xs mt-1">Passwords do not match</p>
            )}
          </div>
        </div>

        <button type="submit" className="flex items-center gap-2 px-8 py-3 bg-[#6A9739] text-white rounded-md font-bold hover:bg-[#5a8230] transition-colors">
          <Save size={18} /> Update Password
        </button>
      </form>
    </div>
  );
};
export default PasswordTab;