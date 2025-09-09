import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { mockAppointments } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';

export function PatientAppointments() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<string>('all');
  
  const userAppointments = mockAppointments.filter(apt => apt.patientId === user?.id);
  
  const filteredAppointments = userAppointments.filter(apt => {
    if (filter === 'all') return true;
    return apt.status === filter;
  });

  const statusCounts = {
    all: userAppointments.length,
    confirmed: userAppointments.filter(apt => apt.status === 'confirmed').length,
    pending: userAppointments.filter(apt => apt.status === 'pending').length,
    completed: userAppointments.filter(apt => apt.status === 'completed').length,
    cancelled: userAppointments.filter(apt => apt.status === 'cancelled').length,
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return '✅';
      case 'pending': return '⏳';
      case 'completed': return '✅';
      case 'cancelled': return '❌';
      default: return '📅';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Appointments</h1>
          <p className="text-gray-600 mt-1">Manage and track your healthcare appointments</p>
        </div>
        <Button>
          Book New Appointment
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {Object.entries(statusCounts).map(([status, count]) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                filter === status
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {getStatusIcon(status)} {status.charAt(0).toUpperCase() + status.slice(1)} ({count})
            </button>
          ))}
        </nav>
      </div>

      {/* Appointments List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map((appointment) => (
            <Card key={appointment.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {appointment.doctorName}
                      </h3>
                      <p className="text-sm text-gray-600">{appointment.type}</p>
                    </div>
                  </div>
                  <Badge variant={appointment.status as any}>
                    {appointment.status}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{appointment.date}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{appointment.time}</span>
                  </div>
                  
                  {appointment.notes && (
                    <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                      <p className="font-medium">Notes:</p>
                      <p className="mt-1">{appointment.notes}</p>
                    </div>
                  )}
                  
                  <div className="flex space-x-2 pt-3">
                    {appointment.status === 'confirmed' && (
                      <>
                        <Button size="sm" variant="outline">
                          <Phone className="w-4 h-4 mr-1" />
                          Call
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          Message
                        </Button>
                      </>
                    )}
                    
                    {appointment.status === 'pending' && (
                      <Button size="sm" variant="danger">
                        Cancel
                      </Button>
                    )}
                    
                    {appointment.status === 'completed' && (
                      <Button size="sm" variant="outline">
                        View Report
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="col-span-2 text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
            <p className="text-gray-600 mb-6">
              {filter === 'all' 
                ? "You don't have any appointments yet." 
                : `No ${filter} appointments found.`
              }
            </p>
            <Button>
              Book Your First Appointment
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}