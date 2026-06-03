import { useState, useEffect } from 'react';
import axios from '../../api/axios';
import Navbar from '../common/Navbar';
import LoadingSpinner from '../common/LoadingSpinner';
import SortableTable from '../common/SortableTable';
import StarRating from '../common/StarRating';
import { toast } from 'react-toastify';

const StoreOwnerDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await axios.get('/store-owner/dashboard');
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      const message = error.response?.data?.message || 'Failed to load dashboard';
      toast.error(message);
      setDashboardData(null);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'name', label: 'User Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    {
      key: 'rating',
      label: 'Rating',
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          <StarRating value={value} />
          <span className="text-sm text-gray-600">({value}/5)</span>
        </div>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <LoadingSpinner />
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-500 text-lg">No store data available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Store Owner Dashboard</h1>

        {/* Store Summary Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {dashboardData.store.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Address</p>
              <p className="text-md text-gray-900">{dashboardData.store.address}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-2">Average Rating</p>
              <div className="flex items-center gap-3">
                <StarRating value={dashboardData.store.averageRating || 0} />
                <span className="text-2xl font-bold text-gray-900">
                  {dashboardData.store.averageRating
                    ? parseFloat(dashboardData.store.averageRating).toFixed(2)
                    : 'No ratings yet'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Ratings Table */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Customer Ratings ({dashboardData.raters.length})
          </h3>
          {dashboardData.raters.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No ratings yet</p>
            </div>
          ) : (
            <SortableTable columns={columns} data={dashboardData.raters} />
          )}
        </div>
      </div>
    </div>
  );
};

export default StoreOwnerDashboard;
