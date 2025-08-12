import React, { useState } from 'react';
import { assets, ownerMenuLinks } from '../../assets/assets';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api';

const Sidebar = () => {
    const { currentUser, updateUser } = useAuth();
    const location = useLocation();
    const [imageFile, setImageFile] = useState(null);

    const handleImageChange = (e) => {
        if (e.target.files[0]) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleImageUpload = async () => {
        if (!imageFile) return;

        const formData = new FormData();
        formData.append('image', imageFile);

        try {
            const res = await api.patch('/auth/user/', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            updateUser(res.data); // Update user in context
            setImageFile(null); // Clear the selected file
            alert('Profile image updated!');
        } catch (error) {
            console.error('Failed to upload image', error);
            alert('Failed to upload image.');
        }
    };

    // Determine which image to display
    const displayImage = imageFile 
        ? URL.createObjectURL(imageFile) 
        : currentUser?.image || assets.profile_icon; // Use a default icon from assets

    return (
        <div className='relative min-h-screen md:flex flex-col items-center pt-8 max-w-13 md:max-w-60 w-full border-r border-borderColor text-sm bg-white'>
            
            {/* Profile Image Upload */}
            <div className='relative group mb-2'>
                <label htmlFor="image" className="cursor-pointer">
                    <img
                        src={displayImage}
                        alt="User avatar"
                        className='h-12 w-12 md:h-16 md:w-16 rounded-full mx-auto object-cover border-2 border-gray-200'
                    />
                    <input
                        type="file"
                        id='image'
                        accept='image/*'
                        hidden
                        onChange={handleImageChange}
                    />
                    <div className='absolute inset-0 bg-black/20 rounded-full hidden group-hover:flex items-center justify-center'>
                        <img src={assets.edit_icon} alt="Edit icon" className='w-6 h-6' />
                    </div>
                </label>
            </div>

            {/* Save Button */}
            {imageFile && (
                <button
                    onClick={handleImageUpload}
                    className='mb-2 flex items-center gap-1 p-2 bg-blue-100 text-blue-600 cursor-pointer text-xs rounded-md hover:bg-blue-200 transition-colors'
                >
                    Save
                    <img src={assets.check_icon} width={13} alt="Check icon" />
                </button>
            )}

            {/* User Name */}
            <p className='mt-2 text-base font-medium text-gray-800 max-md:hidden'>{currentUser?.username}</p>

            {/* Navigation Links */}
            <div className='w-full mt-4'>
                {ownerMenuLinks.map((link, index) => (
                    <NavLink
                        key={index}
                        to={link.path}
                        className={({ isActive }) =>
                            `relative flex items-center gap-3 w-full py-3 px-4 first:mt-6 hover:bg-gray-100 transition-colors ${
                                isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <img
                                    src={isActive ? link.coloredIcon : link.icon}
                                    alt={`${link.name} icon`}
                                    className='w-5 h-5'
                                />
                                <span className='max-md:hidden font-medium'>{link.name}</span>
                                {isActive && (
                                    <div className='bg-blue-600 w-1 h-full rounded-r-full left-0 absolute' />
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </div>
        </div>
    );
};

export default Sidebar;
