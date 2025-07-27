import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import avatarIcon from '../../assets/images/profile.png';
import logoutIcon from '../../assets/images/logout.png';
import cameraIcon from '../../assets/images/camera.png';

const EditProfile = () => {
  const navigate = useNavigate();
  const fileInputCameraRef = useRef(null);
  const fileInputGalleryRef = useRef(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalcode, setpostalCode] = useState('');
  const [profileImage, setProfileImage] = useState(avatarIcon);
  const [showModal, setShowModal] = useState(false);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      navigate('/signin');
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    alert('Changes saved!');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
    setShowModal(false); // Close modal
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-sm text-center">
        <button className="border px-4 py-1 rounded-full text-gray-700 text-sm mb-4">Edit</button>

        <div className="relative flex justify-center mb-4">
          <img
            src={profileImage}
            alt="User Avatar"
            className="w-24 h-24 rounded-full border border-blue-500 object-cover"
          />
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="absolute bottom-0 right-[36%] bg-white border rounded-full p-1 shadow-md hover:bg-gray-100"
          >
            <img src={cameraIcon} alt="Upload" className="w-5 h-5" />
          </button>
        </div>

        <h2 className="text-xl font-bold text-blue-600 mb-6">Edit Profile</h2>

        <form onSubmit={handleSave} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-full py-2 px-4 text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-full py-2 px-4 text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border rounded-full py-2 px-4 text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="text"
            placeholder="Postal Code"
            value={postalcode}
            onChange={(e) => setpostalCode(e.target.value)}
            className="w-full border rounded-full py-2 px-4 text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <div className="flex justify-between items-center mt-6">
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 border border-red-500 text-red-600 px-4 py-2 rounded-full text-sm hover:bg-red-50"
            >
              <img src={logoutIcon} alt="Logout" className="w-4 h-4" />
              Logout
            </button>

            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white px-6 py-2 rounded-full font-semibold shadow-md"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-72 text-center">
            <h3 className="text-lg font-semibold mb-4">Update Profile Picture</h3>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => fileInputCameraRef.current.click()}
                className="flex items-center justify-center gap-2 border border-blue-500 text-blue-600 px-4 py-2 rounded-full hover:bg-blue-50"
              >
                📷 Take Photo
              </button>
              <button
                onClick={() => fileInputGalleryRef.current.click()}
                className="flex items-center justify-center gap-2 border border-green-500 text-green-600 px-4 py-2 rounded-full hover:bg-green-50"
              >
                🖼️ Choose from Gallery
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="text-sm text-gray-500 hover:underline mt-2"
              >
                Cancel
              </button>
            </div>
          </div>

          {/* Hidden Inputs */}
          <input
            ref={fileInputCameraRef}
            type="file"
            accept="image/*"
            capture="user"
            className="hidden"
            onChange={handleImageChange}
          />
          <input
            ref={fileInputGalleryRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
        </div>
      )}
    </div>
  );
};

export default EditProfile;
