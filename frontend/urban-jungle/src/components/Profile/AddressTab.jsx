import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Home, Briefcase, X } from 'lucide-react';
import authService from '../../services/authService';

const AddressTab = ({ currentUser }) => {
  const [addresses, setAddresses] = useState(currentUser?.addresses || []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const initialFormState = { id: null, type: "Home", name: "", phone: "", detail: "", isDefault: false };
  const [formData, setFormData] = useState(initialFormState);

  const handleAddNew = () => {
    setFormData(initialFormState);
    setIsModalOpen(true);
  };

  const handleEdit = (address) => {
    setFormData(address);
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await authService.updateAddress(formData);
        alert("Address updated successfully!");
      } else {
        const newAddress = {
          ...formData,
          id: Date.now().toString(),
          isDefault: addresses.length === 0 ? true : formData.isDefault
        };
        await authService.addAddress(newAddress);
        alert("Address added successfully!");
      }
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Failed to save address");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this address?")) {
      try {
        await authService.deleteAddress(id);
        alert("Address deleted successfully!");
        window.location.reload();
      } catch (error) {
        console.error(error);
        alert("Failed to delete address");
      }
    }
  };

  return (
    <div className="animate-in fade-in zoom-in duration-300 relative">
      <div className="flex justify-between items-center mb-6 pb-4 border-b">
        <h2 className="text-xl font-bold text-gray-800">Address Book</h2>
        <button
          onClick={handleAddNew}
          className="flex items-center gap-2 text-sm font-bold text-[#6A9739] hover:underline"
        >
          <Plus size={16} /> Add New Address
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addresses.map((addr) => (
          <div key={addr.id} className={`relative border rounded-lg p-6 ${addr.isDefault ? 'border-[#6A9739] bg-green-50/30' : 'border-gray-200 hover:border-gray-300'}`}>
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                {addr.type === 'Home' ? <Home size={18} className="text-gray-500" /> : <Briefcase size={18} className="text-gray-500" />}
                <span className="font-bold text-gray-800">{addr.type}</span>
                {addr.isDefault && <span className="text-[10px] bg-[#6A9739] text-white px-2 py-0.5 rounded-full uppercase tracking-wider">Default</span>}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(addr)}
                  className="text-gray-400 hover:text-blue-500 p-1"
                >
                  <Edit2 size={16} />
                </button>
                {!addr.isDefault && (
                  <button onClick={() => handleDelete(addr.id)} className="text-gray-400 hover:text-red-500 p-1"><Trash2 size={16} /></button>
                )}
              </div>
            </div>

            <div className="text-sm text-gray-600 space-y-1">
              <p className="font-medium text-gray-900">{addr.name}</p>
              <p>{addr.phone}</p>
              <p className="text-gray-500">{addr.detail}</p>
            </div>
          </div>
        ))}

        <button
          onClick={handleAddNew}
          className="border-2 border-dashed border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center text-gray-400 hover:border-[#6A9739] hover:text-[#6A9739] transition-all min-h-[180px]"
        >
          <Plus size={32} className="mb-2" />
          <span className="font-medium">Add New Address</span>
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-4 border-b bg-gray-50">
              <h3 className="text-lg font-bold text-gray-800">
                {formData.id ? 'Update Address' : 'Add New Address'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio" name="type" value="Home"
                    checked={formData.type === 'Home'} onChange={handleChange}
                    className="accent-[#6A9739]"
                  />
                  <span className="text-sm font-medium">Home</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio" name="type" value="Office"
                    checked={formData.type === 'Office'} onChange={handleChange}
                    className="accent-[#6A9739]"
                  />
                  <span className="text-sm font-medium">Office</span>
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Full Name</label>
                <input
                  type="text" name="name" required
                  value={formData.name} onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-[#6A9739] focus:ring-1 focus:ring-[#6A9739]"
                  placeholder="Ex: Minh Dang"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone Number</label>
                <input
                  type="tel" name="phone" required
                  value={formData.phone} onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-[#6A9739] focus:ring-1 focus:ring-[#6A9739]"
                  placeholder="Ex: 0912..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Address Detail</label>
                <textarea
                  name="detail" required rows="3"
                  value={formData.detail} onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-[#6A9739] focus:ring-1 focus:ring-[#6A9739]"
                  placeholder="Ex: 123 Street, City..."
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox" name="isDefault"
                  checked={formData.isDefault} onChange={handleChange}
                  className="w-4 h-4 accent-[#6A9739] rounded"
                />
                <span className="text-sm text-gray-700">Set as default address</span>
              </label>

              <div className="flex gap-3 mt-6 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-[#6A9739] text-white rounded-lg hover:bg-[#5a8230] font-medium shadow-sm"
                >
                  {formData.id ? 'Save Changes' : 'Add Address'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddressTab;