import React, { useState, useEffect } from 'react';
import apiService from '../services/api';

const ConnectionTest: React.FC = () => {
  const [connectionStatus, setConnectionStatus] = useState<'testing' | 'connected' | 'error'>('testing');
  const [backendMessage, setBackendMessage] = useState('');
  const [healthStatus, setHealthStatus] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    testConnections();
  }, []);

  const testConnections = async () => {
    setConnectionStatus('testing');
    setErrorMessage('');
    
    try {
      // Test basic backend connection
      const backendResponse = await apiService.testConnection();
      setBackendMessage(backendResponse.message);
      setConnectionStatus('connected');

      // Test health endpoint
      try {
        const healthResponse = await apiService.healthCheck();
        setHealthStatus(healthResponse);
      } catch (healthError) {
        console.warn('Health check failed:', healthError);
        // Don't fail the whole test if health check fails
      }
    } catch (error) {
      console.error('Connection test failed:', error);
      setConnectionStatus('error');
      setErrorMessage(error.message || 'Failed to connect to backend server');
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">🔗 Connection Status</h2>
      
      <div className="space-y-4">
        {/* Backend Connection */}
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${
            connectionStatus === 'connected' ? 'bg-green-500' : 
            connectionStatus === 'error' ? 'bg-red-500' : 'bg-yellow-500'
          }`}></div>
          <span className="font-medium">Backend Server</span>
          <span className={`text-sm ${
            connectionStatus === 'connected' ? 'text-green-600' : 
            connectionStatus === 'error' ? 'text-red-600' : 'text-yellow-600'
          }`}>
            {connectionStatus === 'connected' ? '✅ Connected' : 
             connectionStatus === 'error' ? '❌ Error' : '⏳ Testing...'}
          </span>
        </div>

        {backendMessage && (
          <div className="ml-6 p-3 bg-gray-100 rounded">
            <p className="text-sm text-gray-700">{backendMessage}</p>
          </div>
        )}

        {errorMessage && (
          <div className="ml-6 p-3 bg-red-50 rounded">
            <p className="text-sm text-red-700">
              <strong>Error:</strong> {errorMessage}
            </p>
            <p className="text-xs text-red-600 mt-1">
              Make sure the backend server is running on port 5000
            </p>
          </div>
        )}

        {/* Health Status */}
        {healthStatus && (
          <div className="ml-6 p-3 bg-green-50 rounded">
            <p className="text-sm text-green-700">
              <strong>Status:</strong> {healthStatus.status}
            </p>
            <p className="text-sm text-green-700">
              <strong>Message:</strong> {healthStatus.message}
            </p>
            <p className="text-sm text-green-700">
              <strong>Timestamp:</strong> {new Date(healthStatus.timestamp).toLocaleString()}
            </p>
          </div>
        )}

        {/* Test Button */}
        <button
          onClick={testConnections}
          className="ml-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          🔄 Test Connection Again
        </button>
      </div>
    </div>
  );
};

export default ConnectionTest;
