/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
'use server';
import db from "@/service/prisma";

export async function getAllJobs() {
  try {
    const jobs = await db.job.findMany()
    return jobs;
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return [];
  }
}

export async function searchJobs(formData) {
  try {
    const search = formData.get('search');
    const location = formData.get('location');
    const job_type = formData.get('job_type');
    const employment_type = formData.get('employment_type');
    const min_salary = formData.get('min_salary');
    const max_salary = formData.get('max_salary');
    
    // Build Prisma where clause
    const where = {};
    
    // Search filter - search by title and description
    if (search && search.trim()) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }
    
    // Location filter
    if (location && location.trim()) {
      where.location = { contains: location, mode: 'insensitive' };
    }
    
    // Job type filter
    if (job_type && job_type.trim()) {
      where.job_type = job_type;
    }
    
    // Employment type filter
    if (employment_type && employment_type.trim()) {
      where.employment_type = employment_type;
    }
    
    // Salary range filters
    if (min_salary && min_salary.trim()) {
      const minSal = parseInt(min_salary);
      if (!isNaN(minSal)) {
        where.salary = { ...where.salary, gte: minSal };
      }
    }
    
    if (max_salary && max_salary.trim()) {
      const maxSal = parseInt(max_salary);
      if (!isNaN(maxSal)) {
        where.salary = { ...where.salary, lte: maxSal };
      }
    }
    
    const jobs = await db.job.findMany({ where });
    return jobs;
  } catch (error) {
    console.error('Error searching jobs:', error);
    return [];
  }
}

export async function getJobById(id) {
  try {
    const job = await db.job.findUnique({ where: { id } });
    return job;
  } catch (error) {
    console.error('Error fetching job by ID:', error);
    return null;
  }
}