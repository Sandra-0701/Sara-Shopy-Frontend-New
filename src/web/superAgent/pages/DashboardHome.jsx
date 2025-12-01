import React, { useState, useEffect } from 'react';
import { FiMapPin, FiUsers, FiUser, FiHome, FiAlertCircle, FiLoader, FiCalendar, FiFilter, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { MdAssignmentInd } from 'react-icons/md';
import { apiRequest } from '../../utils/api'; // Adjust path if needed

export default function SuperAgentDashboardHome() {
  const [data, setData] = useState({ 
    superAgent: null, 
    stats: {
      ridesCount: 0,
      shopsCount: 0,
      usersCount: 0
    },
    rides: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateFilter, setDateFilter] = useState({
    fromDate: '',
    toDate: ''
  });
  const [filteredRides, setFilteredRides] = useState([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setError('');
        // The apiRequest utility will automatically add Authorization header
        const response = await apiRequest('/api/superagent/dashboard');
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || 'Failed to fetch dashboard data');
        }

        const dashboardData = await response.json();
        setData(dashboardData);
        setFilteredRides(dashboardData.rides || []);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError(err.message || 'An unexpected error occurred.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []); // Runs once when component mounts

  useEffect(() => {
    // Filter rides based on date range
    if (data.rides && data.rides.length > 0) {
      let filtered = [...data.rides];
      
      if (dateFilter.fromDate) {
        filtered = filtered.filter(ride => 
          new Date(ride.date) >= new Date(dateFilter.fromDate)
        );
      }
      
      if (dateFilter.toDate) {
        filtered = filtered.filter(ride => 
          new Date(ride.date) <= new Date(dateFilter.toDate)
        );
      }
      
      setFilteredRides(filtered);
    }
  }, [dateFilter, data.rides]);

  const handleDateFilterChange = (e) => {
    const { name, value } = e.target;
    setDateFilter(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetFilters = () => {
    setDateFilter({
      fromDate: '',
      toDate: ''
    });
  };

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

  // Group rides by date
  const ridesByDate = filteredRides.reduce((acc, ride) => {
    const date = new Date(ride.date).toLocaleDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(ride);
    return acc;
  }, {});

  return (
    <div className="p-3 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-black">SUPER AGENT DASHBOARD</h2>
      
      {/* Super Agent Info Card */}
      <div className="bg-gray-900 rounded-lg p-4 sm:p-6 shadow-lg border border-gray-800 mb-6 sm:mb-8">
        <div className="flex items-center mb-4">
          <div className="bg-yellow-500 p-3 rounded-lg mr-4">
            <MdAssignmentInd className="text-black text-xl sm:text-2xl" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-white">Welcome, {data.superAgent?.name || 'Super Agent'}</h3>
            <p className="text-gray-400 text-sm sm:text-base">District: {data.superAgent?.assignedDistrict || 'N/A'}</p>
          </div>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-gray-900 rounded-lg p-4 sm:p-6 shadow-lg border border-gray-800">
          <div className="flex items-center">
            <div className="bg-blue-500 p-3 rounded-lg mr-4">
              <FiHome className="text-white text-xl" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-white">Total Rides</h3>
              <p className="text-xl sm:text-2xl font-bold text-blue-400">{data.stats?.ridesCount || 0}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-900 rounded-lg p-4 sm:p-6 shadow-lg border border-gray-800">
          <div className="flex items-center">
            <div className="bg-green-500 p-3 rounded-lg mr-4">
              <FiHome className="text-white text-xl" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-white">Total Shops</h3>
              <p className="text-xl sm:text-2xl font-bold text-green-400">{data.stats?.shopsCount || 0}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-900 rounded-lg p-4 sm:p-6 shadow-lg border border-gray-800">
          <div className="flex items-center">
            <div className="bg-purple-500 p-3 rounded-lg mr-4">
              <FiUsers className="text-white text-xl" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-white">Total Users</h3>
              <p className="text-xl sm:text-2xl font-bold text-purple-400">{data.stats?.usersCount || 0}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Rides Details Section */}
      <div className="bg-gray-900 rounded-lg shadow-lg border border-gray-800">
        <div className="p-4 sm:p-6 border-b border-gray-800">
          <div className="flex flex-col sm:flex-row sm:items-center mb-4">
            <div className="flex items-center mb-3 sm:mb-0">
              <FiCalendar className="text-yellow-500 mr-2 text-xl" />
              <h3 className="text-lg sm:text-xl font-semibold text-white">Rides Details</h3>
              <span className="ml-auto bg-yellow-500 text-black px-2 sm:px-3 py-1 rounded-full text-sm sm:text-base font-medium">
                {filteredRides.length} Rides
              </span>
            </div>
            
            {/* Mobile Filter Toggle */}
            <button 
              className="sm:hidden flex items-center text-gray-400 ml-auto"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
            >
              <FiFilter className="mr-2" />
              <span>Filters</span>
              {showMobileFilters ? <FiChevronUp /> : <FiChevronDown />}
            </button>
          </div>
          
          {/* Date Filter - Always visible on desktop, toggleable on mobile */}
          <div className={`${showMobileFilters ? 'block' : 'hidden'} sm:block flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-4`}>
            <div className="flex items-center">
              <label htmlFor="fromDate" className="text-gray-400 mr-2 text-sm sm:text-base">From:</label>
              <input
                type="date"
                id="fromDate"
                name="fromDate"
                value={dateFilter.fromDate}
                onChange={handleDateFilterChange}
                className="bg-gray-800 text-white border border-gray-700 rounded px-3 sm:px-4 py-2 focus:outline-none focus:border-yellow-500 w-full sm:w-auto"
              />
            </div>
            
            <div className="flex items-center">
              <label htmlFor="toDate" className="text-gray-400 mr-2 text-sm sm:text-base">To:</label>
              <input
                type="date"
                id="toDate"
                name="toDate"
                value={dateFilter.toDate}
                onChange={handleDateFilterChange}
                className="bg-gray-800 text-white border border-gray-700 rounded px-3 sm:px-4 py-2 focus:outline-none focus:border-yellow-500 w-full sm:w-auto"
              />
            </div>
            
            <button
              onClick={resetFilters}
              className="bg-gray-700 hover:bg-gray-600 text-white px-3 sm:px-4 py-2 rounded transition-colors text-sm sm:text-base"
            >
              Reset
            </button>
          </div>
        </div>
        
        {Object.keys(ridesByDate).length > 0 ? (
          <div className="p-4 sm:p-6">
            {Object.entries(ridesByDate).map(([date, rides]) => (
              <div key={date} className="mb-6">
                <h4 className="text-base sm:text-lg font-medium text-white mb-3">{date}</h4>
                
                {/* Desktop Table View */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-800 text-left">
                        <th className="px-3 sm:px-6 py-3 text-gray-400 font-medium text-xs sm:text-sm">Ride ID</th>
                        <th className="px-3 sm:px-6 py-3 text-gray-400 font-medium text-xs sm:text-sm">User</th>
                        <th className="px-3 sm:px-6 py-3 text-gray-400 font-medium text-xs sm:text-sm">From</th>
                        <th className="px-3 sm:px-6 py-3 text-gray-400 font-medium text-xs sm:text-sm">To</th>
                        <th className="px-3 sm:px-6 py-3 text-gray-400 font-medium text-xs sm:text-sm">Distance</th>
                        <th className="px-3 sm:px-6 py-3 text-gray-400 font-medium text-xs sm:text-sm">Fare</th>
                        <th className="px-3 sm:px-6 py-3 text-gray-400 font-medium text-xs sm:text-sm">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rides.map((ride) => (
                        <tr key={ride._id} className="border-t border-gray-800 hover:bg-gray-800 transition-colors">
                          <td className="px-3 sm:px-6 py-3 text-white text-xs sm:text-sm">{ride.rideId}</td>
                          <td className="px-3 sm:px-6 py-3 text-white text-xs sm:text-sm">{ride.userName}</td>
                          <td className="px-3 sm:px-6 py-3 text-white text-xs sm:text-sm">{ride.from}</td>
                          <td className="px-3 sm:px-6 py-3 text-white text-xs sm:text-sm">{ride.to}</td>
                          <td className="px-3 sm:px-6 py-3 text-white text-xs sm:text-sm">{ride.distance} km</td>
                          <td className="px-3 sm:px-6 py-3 text-white text-xs sm:text-sm">₹{ride.fare}</td>
                          <td className="px-3 sm:px-6 py-3">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              ride.status === 'completed' ? 'bg-green-900 text-green-300' : 
                              ride.status === 'cancelled' ? 'bg-red-900 text-red-300' : 
                              'bg-yellow-900 text-yellow-300'
                            }`}>
                              {ride.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {/* Mobile Card View */}
                <div className="sm:hidden space-y-3">
                  {rides.map((ride) => (
                    <div key={ride._id} className="bg-gray-800 rounded-lg p-3 border border-gray-700">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-white font-medium text-sm">ID: {ride.rideId}</p>
                          <p className="text-gray-400 text-xs">User: {ride.userName}</p>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          ride.status === 'completed' ? 'bg-green-900 text-green-300' : 
                          ride.status === 'cancelled' ? 'bg-red-900 text-red-300' : 
                          'bg-yellow-900 text-yellow-300'
                        }`}>
                          {ride.status}
                        </span>
                      </div>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-400">From:</span>
                          <span className="text-white">{ride.from}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">To:</span>
                          <span className="text-white">{ride.to}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Distance:</span>
                          <span className="text-white">{ride.distance} km</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Fare:</span>
                          <span className="text-white">₹{ride.fare}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-gray-500">
            No rides found for selected period.
          </div>
        )}
      </div>
    </div>
  );
}