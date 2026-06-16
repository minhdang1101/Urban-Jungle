import React, { useState, useEffect, useRef } from "react";
import { Camera, Save, MapPin, User, Lock, Mail, Phone } from "lucide-react";
import Header from "../Header/HeaderShop/Header";
import Footer from "../Footer/Footer";
import authService from "../../services/authService";
const EditProfile = ({ currentUser }) => {
  const [avatar, setAvatar] = useState(
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  );
  const [avatarFile, setAvatarFile] = useState(null);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "Vietnam",
    bio: "",
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        full_name: currentUser.name || "",
        email: currentUser.email || "",
        phone: currentUser.phone || "",
        address: currentUser.address || "",
        city: currentUser.city || "",
        country: currentUser.country || "Vietnam",
        bio: currentUser.bio || "",
      });
      if (currentUser.avatar) {
        setAvatar(currentUser.avatar);
      }
    }
  }, [currentUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setAvatar(imageUrl);
      setAvatarFile(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Create FormData object for file upload
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });

    if (avatarFile) {
      data.append('avatar', avatarFile);
    }

    authService.updateProfile(data)
      .then(() => {
        alert("Profile updated successfully!");
        window.location.reload();
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to update profile");
      });
  };

  return (
    <div className="font-sans">
      <div className="container mx-auto max-w-5xl min-h-screen bg-gray-50 py-10 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          <div className="lg:col-span-12">
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 md:p-10">
              <h2 className="text-xl font-bold text-gray-800 mb-6 pb-4 border-b">
                Public Profile
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-10">
                  <div className="relative group">
                    <img
                      src={avatar}
                      alt="Profile"
                      className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-md"
                    />
                    <label
                      htmlFor="avatar-upload"
                      className="absolute bottom-0 right-0 bg-[#6A9739] text-white p-2 rounded-full cursor-pointer hover:bg-[#5a8230] transition-colors shadow-sm"
                    >
                      <Camera size={16} />
                    </label>
                    <input
                      id="avatar-upload"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg">
                      Profile Picture
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">
                      PNG, JPG up to 5MB
                    </p>
                    <div className="flex gap-3">
                      <label
                        htmlFor="avatar-upload"
                        className="px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        Upload new
                      </label>
                      <button
                        type="button"
                        onClick={() => setAvatar("")}
                        className="px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-50 rounded transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-md border border-gray-300 focus:outline-none focus:border-[#6A9739] focus:ring-1 focus:ring-[#6A9739] transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        className="absolute left-3 top-3 text-gray-400"
                        size={18}
                      />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:outline-none focus:border-[#6A9739] focus:ring-1 focus:ring-[#6A9739] transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone
                        className="absolute left-3 top-3 text-gray-400"
                        size={18}
                      />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:outline-none focus:border-[#6A9739] focus:ring-1 focus:ring-[#6A9739] transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-8 space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Bio / Notes
                  </label>
                  <textarea
                    name="bio"
                    rows="3"
                    value={formData.bio}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:border-[#6A9739] focus:ring-1 focus:ring-[#6A9739] transition-all resize-none"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-md border border-gray-300 focus:outline-none focus:border-[#6A9739] transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Country
                    </label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-md border border-gray-300 focus:outline-none focus:border-[#6A9739] bg-white transition-all"
                    >
                      <option value="Vietnam">Vietnam</option>
                      <option value="USA">United States</option>
                      <option value="Japan">Japan</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t">
                  <button
                    onClick={handleSubmit}
                    type="submit"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 bg-[#6A9739] text-white rounded-md font-bold hover:bg-[#5a8230] transition-colors shadow-sm"
                  >
                    <Save size={18} /> Save Changes
                  </button>
                  <button
                    type="button"
                    className="w-full sm:w-auto px-6 py-3 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
