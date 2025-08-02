/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
import React from 'react';

const JobGrid = ({ jobs }) => {
  if (jobs.length === 0) {
    return (
      <div className="flex-1 p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">No jobs found</h2>
        <p className="text-gray-300">Try adjusting your filters to see more results.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 p-8">
      <div className="mb-6">
        <p className="text-gray-300">{jobs.length} job(s) found</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <div key={job.id} className="bg-gray-800 rounded-lg shadow-md border border-gray-700 p-6 hover:shadow-lg transition-shadow">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-white mb-2">{job.title}</h2>
              <p className="text-gray-300 text-sm mb-2">{job.location}</p>
              <p className="text-indigo-400 font-medium">₹{job.salary.toLocaleString('en-IN')} per year</p>
            </div>
            
            <p className="text-gray-300 text-sm mb-4 line-clamp-3">{job.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2 py-1 bg-blue-600 text-blue-100 text-xs rounded-full">
                {job.employment_type.replace(/([A-Z])/g, ' $1').trim()}
              </span>
              <span className="px-2 py-1 bg-green-600 text-green-100 text-xs rounded-full capitalize">
                {job.job_type}
              </span>
            </div>
            
            <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2 px-4 rounded-md transition-colors">
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobGrid;
