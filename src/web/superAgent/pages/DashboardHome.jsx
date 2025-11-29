import React, { useState, useEffect } from 'react';
import { FiMapPin, FiUsers, FiUser, FiHome, FiAlertCircle, FiLoader } from 'react-icons/fi';
import { MdAssignmentInd } from 'react-icons/md';
import { apiRequest } from '../../utils/api'; // Adjust path if needed

export default function SuperAgentDashboardHome() {
  const [data, setData] = useState({ superAgent: null, agents: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setError('');
        // The apiRequest utility will automatically add the Authorization header
        const response = await apiRequest('/api/superagent/dashboard');
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || 'Failed to fetch dashboard data');
        }

        const dashboardData = await response.json();
        setData(dashboardData);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError(err.message || 'An unexpected error occurred.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []); // Runs once when the component mounts

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <FiLoader className="animate-spin text-yellow-500 text-4xl mr-3" />
        <div className="text-xl font-semibold text-gray-600">Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <FiAlertCircle className="text-red-500 text-5xl mb-4" />
        <p className="text-red-500 text-lg text-center">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-black">Super Agent Dashboard</h2>
      
      {/* Super Agent Info Card */}
      <div className="bg-gray-900 rounded-lg p-6 shadow-lg border border-gray-800 mb-8">
        <div className="flex items-center mb-4">
          <div className="bg-yellow-500 p-3 rounded-lg mr-4">
            <MdAssignmentInd className="text-black text-2xl" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Welcome, {data.superAgent?.name || 'Super Agent'}</h3>
            <p className="text-gray-400">Manage your agents and assigned areas</p>
          </div>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-4 mt-4">
          <div className="flex items-center">
            <FiMapPin className="text-yellow-500 mr-2" />
            <span className="text-gray-400 mr-2">Assigned District Panchayath:</span>
            <span className="text-white font-medium">{data.superAgent?.assignedDistrict || 'N/A'}</span>
          </div>
        </div>
      </div>
      
      {/* Agents List */}
      <div className="bg-gray-900 rounded-lg shadow-lg border border-gray-800">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center">
            <FiUsers className="text-yellow-500 mr-2 text-xl" />
            <h3 className="text-xl font-semibold text-white">Assigned Agents</h3>
            <span className="ml-auto bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-medium">
              {data.agents.length} Total
            </span>
          </div>
        </div>
        
        {data.agents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-800 text-left">
                  <th className="px-6 py-4 text-gray-400 font-medium">Username</th>
                  <th className="px-6 py-4 text-gray-400 font-medium">Panchayath(s)</th>
                  <th className="px-6 py-4 text-gray-400 font-medium">Place</th>
                </tr>
              </thead>
              <tbody>
                {data.agents.map((agent) => (
                  <tr key={agent._id} className="border-t border-gray-800 hover:bg-gray-800 transition-colors">
                    <td className="px-6 py-4 text-white flex items-center">
                      <FiUser className="text-gray-400 mr-2" />
                      {agent.username}
                    </td>
                    <td className="px-6 py-4 text-white">
                      {agent.panchayath && agent.panchayath.length > 0 
                        ? agent.panchayath.join(', ') 
                        : 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-white">{agent.place}</td>
                  
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-gray-500">
            No agents assigned to your district yet.
          </div>
        )}
      </div>
    </div>
  );
}