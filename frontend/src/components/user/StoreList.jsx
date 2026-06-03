import { useState, useEffect } from 'react';
import axios from '../../api/axios';
import Navbar from '../common/Navbar';
import LoadingSpinner from '../common/LoadingSpinner';
import StarRating from '../common/StarRating';
import RatingModal from './RatingModal';
import { toast } from 'react-toastify';

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedStore, setSelectedStore] = useState(null);
  const [showRatingModal, setShowRatingModal] = useState(false);

  useEffect(() => {
    fetchStores();
  }, [search]);

  const fetchStores = async () => {
    try {
      const params = {};
      if (search) params.search = search;

      const response = await axios.get('/user/stores', { params });
      setStores(response.data.stores || []);
    } catch (error) {
      console.error('Error fetching stores:', error);
      toast.error('Failed to load stores');
      setStores([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRateStore = (store) => {
    setSelectedStore(store);
    setShowRatingModal(true);
  };

  const handleSubmitRating = async (rating) => {
    try {
      if (selectedStore.myRating) {
        // Update existing rating
        await axios.put(`/user/ratings/${selectedStore.id}`, { rating });
        toast.success('Rating updated successfully!');
      } else {
        // Submit new rating
        await axios.post('/user/ratings', {
          store_id: selectedStore.id,
          rating,
        });
        toast.success('Rating submitted successfully!');
      }
      setShowRatingModal(false);
      setSelectedStore(null);
      fetchStores();
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to submit rating';
      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Browse Stores</h1>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by store name or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
          />
        </div>

        {/* Stores Grid */}
        {loading ? (
          <LoadingSpinner />
        ) : stores.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No stores found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map((store) => (
              <div
                key={store.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{store.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{store.address}</p>

                {/* Average Rating */}
                <div className="mb-3">
                  <p className="text-xs text-gray-500 mb-1">Overall Rating:</p>
                  <div className="flex items-center gap-2">
                    <StarRating value={store.averageRating || 0} />
                    <span className="text-sm text-gray-600">
                      {store.averageRating
                        ? parseFloat(store.averageRating).toFixed(2)
                        : 'No ratings yet'}
                    </span>
                  </div>
                </div>

                {/* User's Rating */}
                <div className="mb-4 pb-4 border-b">
                  <p className="text-xs text-gray-500 mb-1">Your Rating:</p>
                  {store.myRating ? (
                    <div className="flex items-center gap-2">
                      <StarRating value={store.myRating} />
                      <span className="text-sm text-gray-600">({store.myRating}/5)</span>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">Not yet rated</p>
                  )}
                </div>

                {/* Rate Button */}
                <button
                  onClick={() => handleRateStore(store)}
                  className="w-full bg-primary hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium transition"
                >
                  {store.myRating ? 'Edit Rating' : 'Rate Store'}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Rating Modal */}
        {showRatingModal && selectedStore && (
          <RatingModal
            store={selectedStore}
            existingRating={selectedStore.myRating}
            onClose={() => {
              setShowRatingModal(false);
              setSelectedStore(null);
            }}
            onSubmit={handleSubmitRating}
          />
        )}
      </div>
    </div>
  );
};

export default StoreList;
