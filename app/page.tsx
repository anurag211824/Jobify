/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
import JobFilterSidebar from "@/components/JobFilterSidebar";
import JobGrid from "@/components/JobGrid";

import { searchJobs, getAllJobs } from "@/actions/job";

export default async function HomePage({ searchParams }) {
  // Await searchParams before using it
  const params = await searchParams;
  
  // Check if any filters are applied
  const hasFilters = Object.values(params).some(value => 
    value !== undefined && value !== '' && 
    (Array.isArray(value) ? value.length > 0 : true)
  );

  let jobs;
  
  if (hasFilters) {
    // Create FormData from searchParams for the searchJobs function
    const formData = new FormData();
    
    if (params.location) formData.set('location', params.location);
    if (params.job_type) formData.set('job_type', params.job_type);
    if (params.employment_type) formData.set('employment_type', params.employment_type);
    if (params.min_salary) formData.set('min_salary', params.min_salary);
    if (params.max_salary) formData.set('max_salary', params.max_salary);
    if (params.search) formData.set('search', params.search);
    
    jobs = await searchJobs(formData);
  } else {
    // No filters applied, get all jobs
    jobs = await getAllJobs();
  }

  return (
    <div className="flex min-h-screen">
      <JobFilterSidebar />
      <JobGrid jobs={jobs} />
    </div>
  );
}