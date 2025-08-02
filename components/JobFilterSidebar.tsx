/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function JobFilterSidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [salaryRange, setSalaryRange] = useState({
    min: parseInt(searchParams.get('min_salary') || '0'),
    max: parseInt(searchParams.get('max_salary') || '2000000')
  });

  const handleFilterChange = (key, value) => {
    const params = new URLSearchParams(searchParams);
    
    if (value) {
      params.set(key, value.toString());
    } else {
      params.delete(key);
    }
    
    router.push(`/?${params.toString()}`);
  };

  const handleSalaryRangeChange = (value) => {
    const newRange = { ...salaryRange, max: parseInt(value) };
    setSalaryRange(newRange);
    
    const params = new URLSearchParams(searchParams);
    if (newRange.min > 0) params.set('min_salary', newRange.min.toString());
    if (newRange.max < 2000000) params.set('max_salary', newRange.max.toString());
    
    router.push(`/?${params.toString()}`);
  };

  const clearAllFilters = () => {
    const params = new URLSearchParams();
    const search = searchParams.get('search');
    if (search) {
      params.set('search', search);
    }
    setSalaryRange({ min: 0, max: 2000000 });
    router.push(`/?${params.toString()}`);
  };

  return (
    <div className="w-80 bg-white dark:bg-gray-800 shadow-lg border-r border-gray-200 dark:border-gray-700 p-6 overflow-y-auto h-screen">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Filters</h2>
        <button
          onClick={clearAllFilters}
          className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
        >
          Clear All
        </button>
      </div>

      {/* Location Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Location
        </label>
        <input
          type="text"
          placeholder="Enter location..."
          defaultValue={searchParams.get('location') || ''}
          onChange={(e) => handleFilterChange('location', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
        />
      </div>

      {/* Job Type Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Job Type
        </label>
        <select
          defaultValue={searchParams.get('job_type') || ''}
          onChange={(e) => handleFilterChange('job_type', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="">All Types</option>
          <option value="onsite">On-site</option>
          <option value="remote">Remote</option>
          <option value="hybrid">Hybrid</option>
        </select>
      </div>

      {/* Employment Type Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Employment Type
        </label>
        <select
          defaultValue={searchParams.get('employment_type') || ''}
          onChange={(e) => handleFilterChange('employment_type', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="">All Types</option>
          <option value="fullTime">Full Time</option>
          <option value="partTime">Part Time</option>
          <option value="contract">Contract</option>
          <option value="internship">Internship</option>
        </select>
      </div>

      {/* Salary Range Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
          Maximum Salary (₹)
        </label>
        
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-600 dark:text-gray-400">₹0</span>
            <span className="text-xs font-medium text-gray-800 dark:text-gray-200">
              ₹{salaryRange.max.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-gray-600 dark:text-gray-400">₹20L</span>
          </div>
          <input
            type="range"
            min="0"
            max="2000000"
            step="50000"
            value={salaryRange.max}
            onChange={(e) => handleSalaryRangeChange(e.target.value)}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider-thumb"
          />
        </div>
      </div>
    </div>
  );
}