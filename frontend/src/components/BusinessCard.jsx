import { Link } from 'react-router-dom';
import { getBusinessStatus } from '../utils/businessStatus.js';
import StarRating from './StarRating.jsx';

const BusinessCard = ({ business }) => {
  const description = business.description || 'No description available yet.';
  const shortDescription = description.length > 120 ? `${description.slice(0, 120)}...` : description;
  const status = getBusinessStatus(business);

  return (
    <Link
      to={`/businesses/${business._id}`}
      className="block rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-950">{business.name}</h3>
          <p className="mt-1 text-sm text-slate-600">{business.location}</p>
        </div>
        <span className="shrink-0 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
          {business.category}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <StarRating rating={business.averageRating} />
        <span className="text-sm font-medium text-slate-600">{Number(business.averageRating || 0).toFixed(1)}</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span
          className={`rounded-md px-2.5 py-1 font-semibold ${
            status.isOpen === null
              ? 'bg-slate-100 text-slate-600'
              : status.isOpen
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-rose-50 text-rose-700'
          }`}
        >
          {status.label}
        </span>
        <span className="text-slate-500">{status.hoursText}</span>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-700">{shortDescription}</p>
    </Link>
  );
};

export default BusinessCard;
