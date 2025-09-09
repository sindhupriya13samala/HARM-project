import React from 'react';
import { Bed, Pill, Activity, Users, AlertTriangle, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { mockResources, mockAppointments } from '../../data/mockData';

const appointmentData = [
  { day: 'Mon', appointments: 45 },
  { day: 'Tue', appointments: 52 },
  { day: 'Wed', appointments: 38 },
  { day: 'Thu', appointments: 61 },
  { day: 'Fri', appointments: 48 },
  { day: 'Sat', appointments: 25 },
  { day: 'Sun', appointments: 15 }
];

const resourceData = [
  { name: 'Available', value: 35, color: '#10B981' },
  { name: 'Occupied', value: 65, color: '#F59E0B' }
];

export function AdminDashboard() {
  const totalBeds = mockResources.filter(r => r.type === 'bed').reduce((acc, bed) => acc + bed.total, 0);
  const availableBeds = mockResources.filter(r => r.type === 'bed').reduce((acc, bed) => acc + bed.available, 0);
  const lowStockMedicines = mockResources.filter(r => 
    r.type === 'medicine' && r.lowStockThreshold && r.available < r.lowStockThreshold
  );

  const todayAppointments = mockAppointments.filter(apt => 
    apt.date === new Date().toISOString().split('T')[0]
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Hospital Administration</h1>
        <p className="text-purple-100 text-lg">
          Monitor resources, manage staff, and oversee hospital operations.
        </p>
      </div>

      {/* Alert Panel */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center mb-3">
          <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
          <h3 className="font-semibold text-red-800">Critical Alerts</h3>
        </div>
        <div className="space-y-2">
          {lowStockMedicines.map(medicine => (
            <div key={medicine.id} className="flex items-center justify-between text-sm">
              <span className="text-red-700">
                ⚠️ {medicine.name} stock critically low ({medicine.available} remaining)
              </span>
              <Badge variant="error">Action Required</Badge>
            </div>
          ))}
          <div className="flex items-center justify-between text-sm">
            <span className="text-red-700">
              🏥 ICU beds at {((18/20) * 100).toFixed(0)}% capacity
            </span>
            <Badge variant="warning">Monitor</Badge>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="flex items-center p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
              <Bed className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{availableBeds}/{totalBeds}</p>
              <p className="text-sm text-gray-600">Available Beds</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
              <Pill className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{lowStockMedicines.length}</p>
              <p className="text-sm text-gray-600">Low Stock Items</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{todayAppointments.length}</p>
              <p className="text-sm text-gray-600">Today's Appointments</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">127</p>
              <p className="text-sm text-gray-600">Active Staff</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appointments Chart */}
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold">Weekly Appointments</h3>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={appointmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="appointments" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Resource Utilization */}
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold">Resource Utilization</h3>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={resourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {resourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center space-x-6 mt-4">
              {resourceData.map((entry) => (
                <div key={entry.name} className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: entry.color }}
                  ></div>
                  <span className="text-sm text-gray-600">{entry.name}: {entry.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Resource Management Overview */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Resource Management</h3>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Beds */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                <Bed className="w-5 h-5 mr-2 text-blue-600" />
                Bed Management
              </h4>
              <div className="space-y-2">
                {mockResources.filter(r => r.type === 'bed').map(bed => (
                  <div key={bed.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{bed.name}</p>
                      <p className="text-xs text-gray-600">{bed.available} available</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{bed.occupied}/{bed.total}</p>
                      <div className="w-16 bg-gray-200 rounded-full h-2 mt-1">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(bed.occupied / bed.total) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Medicine */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                <Pill className="w-5 h-5 mr-2 text-orange-600" />
                Medicine Inventory
              </h4>
              <div className="space-y-2">
                {mockResources.filter(r => r.type === 'medicine').map(medicine => (
                  <div key={medicine.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{medicine.name}</p>
                      <p className="text-xs text-gray-600">{medicine.available} in stock</p>
                    </div>
                    <Badge 
                      variant={medicine.available < (medicine.lowStockThreshold || 0) ? 'error' : 'success'}
                    >
                      {medicine.available < (medicine.lowStockThreshold || 0) ? 'Low Stock' : 'In Stock'}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Equipment */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                <Activity className="w-5 h-5 mr-2 text-green-600" />
                Equipment Status
              </h4>
              <div className="space-y-2">
                {mockResources.filter(r => r.type === 'equipment').map(equipment => (
                  <div key={equipment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{equipment.name}</p>
                      <p className="text-xs text-gray-600">{equipment.available} available</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{equipment.available}/{equipment.total}</p>
                      <Badge variant={equipment.available > 0 ? 'success' : 'error'}>
                        {equipment.available > 0 ? 'Available' : 'All in Use'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}