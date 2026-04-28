import { useEffect, useState } from 'react';
import api from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';

const emptyForm = {
  name: '',
  category: 'Food',
  location: '',
  phoneNumber: '',
  openingTime: '',
  closingTime: '',
  items: '',
  description: ''
};

const itemsToText = (items) => (Array.isArray(items) ? items.join(', ') : '');

const textToItems = (value) =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

const OwnerDashboardPage = () => {
  const { user } = useAuth();
  const [business, setBusiness] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const fetchBusinessProfile = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await api.get('/businesses');
      const ownedBusiness = response.data.find(
        (item) => String(item.claimedBy || '') === String(user?.id || '')
      );

      setBusiness(ownedBusiness || null);
      setFormData(
        ownedBusiness
          ? {
              name: ownedBusiness.name || '',
              category: ownedBusiness.category || 'Food',
              location: ownedBusiness.location || '',
              phoneNumber: ownedBusiness.phoneNumber || ownedBusiness.contactInfo || '',
              openingTime: ownedBusiness.openingTime || '',
              closingTime: ownedBusiness.closingTime || '',
              items: itemsToText(ownedBusiness.items),
              description: ownedBusiness.description || ''
            }
          : emptyForm
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load business profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusinessProfile();
  }, [user]);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    const payload = {
      ...formData,
      contactInfo: formData.phoneNumber,
      items: textToItems(formData.items)
    };

    try {
      if (business) {
        await api.put(`/businesses/${business._id}/update`, payload);
        setMessage('Business profile updated');
      } else {
        await api.post('/businesses', payload);
        setMessage('Business profile created');
      }

      await fetchBusinessProfile();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save business profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-950">Owner Dashboard</h1>
        <p className="mt-2 text-slate-600">Create and manage your business profile.</p>
      </div>

      {loading && <p className="mt-8 text-slate-600">Loading dashboard...</p>}
      {error && <p className="mt-8 rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      {message && <p className="mt-8 rounded-md bg-emerald-50 p-4 text-sm text-emerald-700">{message}</p>}

      {!loading && (
        <form onSubmit={handleSubmit} className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-950">
            {business ? 'Update Business Profile' : 'Create Business Profile'}
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Business Name</span>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">Category</span>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              >
                <option value="Food">Food</option>
                <option value="Stationery">Stationery</option>
                <option value="PG Accommodation">PG Accommodation</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">Location</span>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">Phone Number</span>
              <input
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">Opening Time</span>
              <input
                type="time"
                name="openingTime"
                value={formData.openingTime}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">Closing Time</span>
              <input
                type="time"
                name="closingTime"
                value={formData.closingTime}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
            </label>
          </div>

          <label className="mt-4 block">
            <span className="text-sm font-medium text-slate-700">Items</span>
            <input
              name="items"
              value={formData.items}
              onChange={handleChange}
              placeholder="Tea, Notebooks, Shared Room"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
          </label>

          <label className="mt-4 block">
            <span className="text-sm font-medium text-slate-700">Description</span>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
          </label>

          <button
            type="submit"
            disabled={saving}
            className="mt-6 w-full rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {saving ? 'Saving...' : business ? 'Update Profile' : 'Create Profile'}
          </button>
        </form>
      )}
    </section>
  );
};

export default OwnerDashboardPage;
