import React from 'react';
import { assets } from '../../assets/assets';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext'; // Import the useAuth hook

const NavbarOwner = () => {
    // Get the current user from the authentication context
    const { currentUser } = useAuth();

    return (
        <div className='flex items-center justify-between px-6 md:px-10 py-4 text-gray-500 border-b border-borderColor relative transition-all bg-white'>
            {/* Logo */}
            <Link to='/'>
                <img src={assets.logo} alt="Company Logo" className='h-7' />
            </Link>

            {/* Welcome Text - Now uses the name from the currentUser object */}
            <p>Welcome, {currentUser?.username || "Owner"}</p>
        </div>
    );
};

export default NavbarOwner;
