import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Stethoscope, Shield, Edit3, Save, X, Upload, Camera } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useAuth } from '../../contexts/AuthContext';
import ImageUpload from '../../components/ImageUpload';
import apiService from '../../services/api';

const specialties = [
  'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology',
  'Psychiatry', 'Radiology', 'Emergency Medicine', 'Internal Medicine', 'Surgery'
];

export function Profile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [profileImageUrl, setProfileImageUrl] = useState<string>(user?.avatar || '');
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+1 (555) 123-4567',
    address: '123 Healthcare Ave, Medical City, MC 12345',
    dateOfBirth: '1990-01-15',
    specialty: user?.specialty || 'Cardiology',
    experience: '12',
    licenseNumber: 'MD123456789',
    department: 'Administration',
    employeeId: 'EMP001',
    bio: 'Dedicated healthcare professional committed to providing excellent patient care and advancing medical knowledge through continuous learning and innovation.'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (imageFile: File | null, previewUrl: string) => {
    setProfileImage(imageFile);
    setProfileImageUrl(previewUrl);
  };

  const handleSave = async () => {
    try {
      // Update profile data first (without image for now)
      const profileData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        bio: formData.bio
      };

      console.log('Saving profile data:', profileData);
      await apiService.updateProfile(profileData);
      
      // Upload image after profile is saved (optional)
      if (profileImage) {
        try {
          const uploadResult = await apiService.uploadProfileImage(profileImage);
          setProfileImageUrl(`http://localhost:5000${uploadResult.imagePath}`);
          console.log('Image uploaded successfully:', uploadResult);
        } catch (imageError) {
          console.warn('Image upload failed, but profile was saved:', imageError);
          // Don't fail the whole save if image upload fails
        }
      }
      
      setIsEditing(false);
      setProfileImage(null); // Clear the file after successful upload
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert(`Error saving profile: ${error.message || 'Please try again.'}`);
    }
  };

  const handleCancel = () => {
    // Reset form data to original values
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: '+1 (555) 123-4567',
      address: '123 Healthcare Ave, Medical City, MC 12345',
      dateOfBirth: '1990-01-15',
      specialty: user?.specialty || 'Cardiology',
      experience: '12',
      licenseNumber: 'MD123456789',
      department: 'Administration',
      employeeId: 'EMP001',
      bio: 'Dedicated healthcare professional committed to providing excellent patient care and advancing medical knowledge through continuous learning and innovation.'
    });
    // Reset image to original
    setProfileImage(null);
    setProfileImageUrl(user?.avatar || '');
    setIsEditing(false);
  };

  const getRoleIcon = () => {
    switch (user?.role) {
      case 'doctor': return <Stethoscope className="w-6 h-6 text-blue-600" />;
      case 'admin': return <Shield className="w-6 h-6 text-purple-600" />;
      default: return <User className="w-6 h-6 text-green-600" />;
    }
  };

  const getRoleColor = () => {
    switch (user?.role) {
      case 'doctor': return 'from-blue-600 to-blue-700';
      case 'admin': return 'from-purple-600 to-purple-700';
      default: return 'from-green-600 to-green-700';
    }
  };

  const renderRoleSpecificFields = () => {
    if (!isEditing) {
      switch (user?.role) {
        case 'doctor':
          return (
            <>
              <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                <Stethoscope className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Specialty</p>
                  <p className="text-gray-900">{formData.specialty}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Experience</p>
                  <p className="text-gray-900">{formData.experience} years</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                <Shield className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-700">License Number</p>
                  <p className="text-gray-900">{formData.licenseNumber}</p>
                </div>
              </div>
            </>
          );
        case 'admin':
          return (
            <>
              <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg">
                <Shield className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Department</p>
                  <p className="text-gray-900">{formData.department}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg">
                <User className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Employee ID</p>
                  <p className="text-gray-900">{formData.employeeId}</p>
                </div>
              </div>
            </>
          );
        default:
          return (
            <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
              <Calendar className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-sm font-medium text-gray-700">Date of Birth</p>
                <p className="text-gray-900">{new Date(formData.dateOfBirth).toLocaleDateString()}</p>
              </div>
            </div>
          );
      }
    } else {
      switch (user?.role) {
        case 'doctor':
          return (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Specialty</label>
                <select
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {specialties.map(specialty => (
                    <option key={specialty} value={specialty}>{specialty}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience</label>
                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                  max="50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">License Number</label>
                <input
                  type="text"
                  name="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </>
          );
        case 'admin':
          return (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="Administration">Administration</option>
                  <option value="IT">IT Department</option>
                  <option value="Human Resources">Human Resources</option>
                  <option value="Finance">Finance</option>
                  <option value="Operations">Operations</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employee ID</label>
                <input
                  type="text"
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </>
          );
        default:
          return (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          );
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className={`bg-gradient-to-r ${getRoleColor()} rounded-2xl p-8 text-white relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full transform translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full transform -translate-x-12 translate-y-12"></div>
        
        {/* Floating Edit Button - Only visible when not editing */}
        {!isEditing && (
          <div className="absolute top-4 right-4">
            <Button
              onClick={() => setIsEditing(true)}
              size="sm"
              className="bg-white bg-opacity-20 border-white border-opacity-30 text-white hover:bg-white hover:bg-opacity-30 backdrop-blur-sm"
            >
              <Edit3 className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </div>
        )}
        
        <div className="relative flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
          <div className="relative">
            {isEditing ? (
              <ImageUpload
                currentImage={profileImageUrl}
                onImageChange={handleImageChange}
                className="mx-auto"
                size="lg"
              />
            ) : (
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-lg">
                <img
                  src={profileImageUrl || user?.avatar || 'https://randomuser.me/api/portraits/men/1.jpg'}
                  alt={user?.name}
                  className="w-28 h-28 rounded-full object-cover"
                />
              </div>
            )}
          </div>
          
          <div className="text-center md:text-left flex-1">
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-2">
              {getRoleIcon()}
              <h1 className="text-3xl font-bold">{user?.name}</h1>
            </div>
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
              <Badge variant="info" className="bg-white bg-opacity-20 text-white border-white border-opacity-30">
                {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
              </Badge>
              {user?.specialty && (
                <Badge variant="info" className="bg-white bg-opacity-20 text-white border-white border-opacity-30">
                  {user.specialty}
                </Badge>
              )}
            </div>
            <p className="text-lg opacity-90 max-w-2xl">
              {formData.bio}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            {!isEditing ? (
              <Button
                onClick={() => setIsEditing(true)}
                variant="outline"
                className="bg-white bg-opacity-20 border-white border-opacity-30 text-white hover:bg-white hover:bg-opacity-30 px-6 py-2"
              >
                <Edit3 className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            ) : (
              <>
                <Button
                  onClick={handleSave}
                  className="bg-white text-gray-900 hover:bg-gray-100 px-6 py-2"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
                <Button
                  onClick={handleCancel}
                  variant="outline"
                  className="bg-transparent border-white border-opacity-30 text-white hover:bg-white hover:bg-opacity-20 px-6 py-2"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold text-gray-900">Personal Information</h3>
            </CardHeader>
            <CardContent className="space-y-6">
              {isEditing ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  {renderRoleSpecificFields()}
                </>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <User className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-700">Full Name</p>
                        <p className="text-gray-900">{formData.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <Mail className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-700">Email</p>
                        <p className="text-gray-900">{formData.email}</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <Phone className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-700">Phone</p>
                        <p className="text-gray-900">{formData.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <MapPin className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-700">Address</p>
                        <p className="text-gray-900">{formData.address}</p>
                      </div>
                    </div>
                  </div>
                  {renderRoleSpecificFields()}
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats & Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-gray-900">Quick Stats</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              {user?.role === 'patient' && (
                <>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Total Appointments</span>
                    <span className="text-xl font-bold text-blue-600">12</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Completed Visits</span>
                    <span className="text-xl font-bold text-green-600">8</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Upcoming</span>
                    <span className="text-xl font-bold text-orange-600">2</span>
                  </div>
                </>
              )}
              
              {user?.role === 'doctor' && (
                <>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Patients Today</span>
                    <span className="text-xl font-bold text-blue-600">8</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Total Patients</span>
                    <span className="text-xl font-bold text-green-600">156</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Rating</span>
                    <span className="text-xl font-bold text-purple-600">4.8★</span>
                  </div>
                </>
              )}
              
              {user?.role === 'admin' && (
                <>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Active Users</span>
                    <span className="text-xl font-bold text-blue-600">342</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">System Uptime</span>
                    <span className="text-xl font-bold text-green-600">99.9%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Alerts</span>
                    <span className="text-xl font-bold text-orange-600">3</span>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-gray-900">Account Settings</h3>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Shield className="w-4 h-4 mr-2" />
                Change Password
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Mail className="w-4 h-4 mr-2" />
                Notification Settings
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <User className="w-4 h-4 mr-2" />
                Privacy Settings
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}