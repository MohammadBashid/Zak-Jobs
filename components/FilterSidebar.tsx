'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import type { FilterCriteria } from '@/hooks/useJobs';

interface FilterSidebarProps {
  onFilterChange: (filters: FilterCriteria) => void;
  filterOptions?: {
    locations: string[];
    jobTypes: string[];
    experienceLevels: string[];
    categories: string[];
    skills: string[];
  };
  searchTerm?: string;
  onSearchTermChange?: (searchTerm: string) => void;
}

const DEFAULT_OPTIONS = {
  locations: ['Remote', 'San Francisco, CA', 'New York, NY', 'Austin, TX', 'Seattle, WA', 'Boston, MA'],
  jobTypes: ['Full-time', 'Part-time', 'Contract', 'Internship'],
  experienceLevels: ['Entry-level', 'Mid-level', 'Senior', 'Executive'],
  categories: ['Software Engineering', 'DevOps', 'Design', 'Product', 'Data Science'],
  skills: ['React', 'Node.js', 'Python', 'TypeScript', 'AWS', 'Docker', 'PostgreSQL'],
};

export default function FilterSidebar({
  onFilterChange,
  filterOptions,
  searchTerm: searchTermProp,
  onSearchTermChange,
}: FilterSidebarProps) {
  const options = filterOptions || DEFAULT_OPTIONS;
  const [searchTerm, setSearchTerm] = useState(searchTermProp || '');
  const [selectedFilters, setSelectedFilters] = useState<FilterCriteria>({});
  const [salaryMin, setSalaryMin] = useState(0);
  const [salaryMax, setSalaryMax] = useState(300000);

  useEffect(() => {
    if (typeof searchTermProp !== 'undefined') {
      setSearchTerm(searchTermProp || '');
      setSelectedFilters((current) => ({ ...current, searchTerm: searchTermProp || undefined }));
    }
  }, [searchTermProp]);

  const handleLocationToggle = (location: string) => {
    const updated = selectedFilters.location || [];
    const newLocations = updated.includes(location)
      ? updated.filter(l => l !== location)
      : [...updated, location];
    
    const newFilters = { ...selectedFilters, location: newLocations.length > 0 ? newLocations : undefined };
    setSelectedFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleJobTypeToggle = (jobType: string) => {
    const updated = selectedFilters.jobType || [];
    const newJobTypes = updated.includes(jobType)
      ? updated.filter(j => j !== jobType)
      : [...updated, jobType];
    
    const newFilters = { ...selectedFilters, jobType: newJobTypes.length > 0 ? newJobTypes : undefined };
    setSelectedFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleExperienceLevelToggle = (level: string) => {
    const updated = selectedFilters.experienceLevel || [];
    const newLevels = updated.includes(level)
      ? updated.filter(l => l !== level)
      : [...updated, level];
    
    const newFilters = { ...selectedFilters, experienceLevel: newLevels.length > 0 ? newLevels : undefined };
    setSelectedFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>, isMin: boolean) => {
    const value = Number(e.target.value);
    const nextSalaryMin = isMin ? value : salaryMin;
    const nextSalaryMax = isMin ? salaryMax : value;

    if (isMin) {
      setSalaryMin(value);
    } else {
      setSalaryMax(value);
    }

    const newFilters = {
      ...selectedFilters,
      salaryMin: nextSalaryMin > 0 ? nextSalaryMin : undefined,
      salaryMax: nextSalaryMax < 300000 ? nextSalaryMax : undefined,
    };
    setSelectedFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    const newFilters = { ...selectedFilters, searchTerm: value || undefined };
    setSelectedFilters(newFilters);
    if (onSearchTermChange) {
      onSearchTermChange(value);
    } else {
      onFilterChange(newFilters);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSalaryMin(0);
    setSalaryMax(300000);
    setSelectedFilters({});
    onFilterChange({});
    if (onSearchTermChange) {
      onSearchTermChange('');
    }
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Search</CardTitle>
        </CardHeader>
        <CardContent>
          <input
            type="text"
            placeholder="Job title, company..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </CardContent>
      </Card>

      {/* Salary Range */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Salary Range</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground">Min: ${salaryMin.toLocaleString()}</label>
            <input
              type="range"
              min="0"
              max="300000"
              step="5000"
              value={salaryMin}
              onChange={(e) => handleSalaryChange(e, true)}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Max: ${salaryMax.toLocaleString()}</label>
            <input
              type="range"
              min="0"
              max="300000"
              step="5000"
              value={salaryMax}
              onChange={(e) => handleSalaryChange(e, false)}
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>

      {/* Job Type */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Job Type</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {options.jobTypes.map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedFilters.jobType?.includes(type) || false}
                onChange={() => handleJobTypeToggle(type)}
                className="w-4 h-4"
              />
              <span className="text-sm">{type}</span>
            </label>
          ))}
        </CardContent>
      </Card>

      {/* Experience Level */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Experience Level</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {options.experienceLevels.map((level) => (
            <label key={level} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedFilters.experienceLevel?.includes(level) || false}
                onChange={() => handleExperienceLevelToggle(level)}
                className="w-4 h-4"
              />
              <span className="text-sm">{level}</span>
            </label>
          ))}
        </CardContent>
      </Card>

      {/* Location */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Location</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {options.locations.map((location) => (
            <label key={location} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedFilters.location?.includes(location) || false}
                onChange={() => handleLocationToggle(location)}
                className="w-4 h-4"
              />
              <span className="text-sm">{location}</span>
            </label>
          ))}
        </CardContent>
      </Card>

      {/* Clear Filters */}
      <Button variant="outline" className="w-full" onClick={clearFilters}>
        Clear Filters
      </Button>
    </div>
  );
}
