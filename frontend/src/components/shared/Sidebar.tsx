import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Calendar, 
  Home, 
  Users, 
  Bed, 
  Pill, 
  Activity, 
  Bell, 
  User,
  Stethoscope,
  BarChart3,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const patientLinks = [
  { to: '/dashboard', icon: Home, label: 'Dashboard' },
  { to: '/appointments', icon: Calendar, label: 'Appointments' },
  { to: '/book-appointment', icon: Stethoscope, label: 'Book Appointment' },
  { to: '/notifications', icon: Bell, label: 'Notifications' },
  { to: '/profile', icon: User, label: 'Profile' }
];

const doctorLinks = [
  { to: '/dashboard', icon: Home, label: 'Dashboard' },
  { to: '/appointments', icon: Calendar, label: 'My Appointments' },
  { to: '/patients', icon: Users, label: 'Patients' },
  { to: '/notifications', icon: Bell, label: 'Notifications' },
  { to: '/profile', icon: User, label: 'Profile' }
];

const adminLinks = [
  { to: '/dashboard', icon: Home, label: 'Dashboard' },
  { to: '/resources', icon: Bed, label: 'Resources' },
  { to: '/users', icon: Users, label: 'User Management' },
  { to: '/reports', icon: BarChart3, label: 'Reports' },
  { to: '/notifications', icon: Bell, label: 'Alerts' },
  { to: '/profile', icon: User, label: 'Profile' }
];

export function Sidebar() {
  const { user, logout } = useAuth();
  
  const getLinks = () => {
    switch (user?.role) {
      case 'patient': return patientLinks;
      case 'doctor': return doctorLinks;
      case 'admin': return adminLinks;
      default: return [];
    }
  };

  return (
    <div className="w-64 bg-white shadow-lg h-full flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">HARMS</h1>
            <p className="text-sm text-gray-500">Healthcare System</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {getLinks().map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
          >
            <link.icon size={20} />
            <span className="font-medium">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="w-full flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}