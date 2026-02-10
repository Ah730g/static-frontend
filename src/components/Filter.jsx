import React from 'react';
import { useNavigate } from 'react-router-dom';

function Filter({ properties, loading, onFilterChange }) {
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    // In static version, just navigate (filters are UI-only)
    if (onFilterChange) onFilterChange();
  };

  const mockProperties = [
    { id: 1, name: 'Apartment' },
    { id: 2, name: 'Villa' },
    { id: 3, name: 'House' },
  ];

  return (
    <form onSubmit={onSubmit}>
      <h2 className="text-2xl font-light mb-2 dark:text-white">
        Search result for <b>Sana'a</b>
      </h2>
      <div className="top flex flex-col gap-1">
        <label htmlFor="city" className="dark:text-gray-200">Location</label>
        <input
          type="text"
          id="city"
          placeholder="City Location"
          className="py-2 pl-2 border dark:border-gray-600 dark:bg-gray-800 dark:text-white outline-none rounded-md"
          name="location"
        />
      </div>
      <div className="bottom flex justify-between mt-1 gap-5">
        <div>
          <label htmlFor="type" className="text-sm dark:text-gray-200">
            Type
          </label>
          <select
            name="type"
            id="type"
            className="border dark:border-gray-600 dark:bg-gray-800 dark:text-white w-24 py-2 pl-1 outline-none rounded-md"
          >
            <option value="">Any</option>
            <option value="rent">Rent</option>
            <option value="buy">Buy</option>
          </select>
        </div>
        <div>
          <label htmlFor="property" className="text-sm dark:text-gray-200">
            Property
          </label>
          <select
            id="property"
            className="border dark:border-gray-600 dark:bg-gray-800 dark:text-white w-24 py-2 pl-1 outline-none rounded-md"
            name="property"
          >
            {mockProperties.map((e) => (
              <option key={e.id} value={e.id}>{e.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="maxPrice" className="text-sm dark:text-gray-200">
            Max Price
          </label>
          <input
            type="number"
            id="maxPrice"
            placeholder="Max Price"
            className="border dark:border-gray-600 dark:bg-gray-800 dark:text-white w-24 py-2 pl-1 outline-none rounded-md"
            name="max"
          />
        </div>
        <div>
          <label htmlFor="bedroom" className="text-sm dark:text-gray-200">
            Bedroom
          </label>
          <input
            type="number"
            id="bedroom"
            placeholder="Bedrooms"
            className="border dark:border-gray-600 dark:bg-gray-800 dark:text-white w-24 py-2 pl-1 outline-none rounded-md"
            name="bedroom"
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            className="bg-yellow-300 dark:bg-yellow-400 hover:bg-yellow-400 dark:hover:bg-yellow-500 text-[#444] dark:text-gray-900 px-4 py-2 rounded-md font-bold transition"
          >
            Filter
          </button>
        </div>
      </div>
    </form>
  );
}

export default Filter;
