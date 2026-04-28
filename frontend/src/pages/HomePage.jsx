import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import BusinessCard from '../components/BusinessCard.jsx';

const categories = [
  {
    name: 'Food',
    description: 'Canteens, cafes, snacks, and quick meals around campus.'
  },
  {
    name: 'Stationery',
    description: 'Printouts, notebooks, project materials, and daily supplies.'
  },
  {
    name: 'PG Accommodation',
    description: 'Student housing, shared rooms, meals, and nearby stays.'
  }
];

const HomePage = () => {
  const [topRated, setTopRated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTopRated = async () => {
      try {
        const response = await api.get('/businesses/top-rated');
        setTopRated(response.data.slice(0, 3));
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load top-rated spots');
      } finally {
        setLoading(false);
      }
    };

    fetchTopRated();
  }, []);

  const openCategory = (category) => {
    navigate(`/businesses?category=${encodeURIComponent(category)}`);
  };

  return (
    <div>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-normal text-slate-950 sm:text-5xl">
              Campus Guide - Local Spot Reviews
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Find trusted food spots, stationery shops, and student accommodation near campus with reviews from people who use them.
            </p>
            <div className="mt-8">
              <Link
                to="/businesses"
                className="inline-flex rounded-md bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                Browse Listings
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-950">Explore Categories</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {categories.map((category) => (
            <button
              key={category.name}
              type="button"
              onClick={() => openCategory(category.name)}
              className="rounded-lg border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:border-emerald-500 hover:shadow-md"
            >
              <h3 className="text-xl font-semibold text-slate-950">{category.name}</h3>
              <p className="mt-3 leading-7 text-slate-600">{category.description}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-slate-950">Top-Rated Spots</h2>
          <Link to="/top-rated" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
            View all
          </Link>
        </div>

        {loading && <p className="mt-6 text-slate-600">Loading top-rated spots...</p>}
        {error && <p className="mt-6 rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        {!loading && !error && topRated.length === 0 && (
          <p className="mt-6 rounded-md bg-white p-4 text-slate-600">No spots available yet.</p>
        )}
        {!loading && !error && topRated.length > 0 && (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {topRated.map((business) => (
              <BusinessCard key={business._id} business={business} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
