import React, { useState } from "react";
import { Search, MapPin, Clock, Bookmark, ChevronDown } from "lucide-react";

const JobDashboard = () => {
  const [searchKeywords, setSearchKeywords] = useState("");

  // Mock data for the jobs
  const featuredJobs = Array(5)
    .fill()
    .map((_, i) => ({
      id: `featured-${i}`,
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      postedAgo: "1 day ago",
      applicants: 22,
      promoted: false,
    }));

  const recommendedJobs = Array(5)
    .fill()
    .map((_, i) => ({
      id: `recommended-${i}`,
      title: "UI/UX Designer",
      company: "Teams",
      location: "Seattle, USA (Remote)",
      postedAgo: "1 day ago",
      applicants: 22,
    }));

  // Job card component - fixed width and height with margin-bottom
  const JobCard = ({ job }) => (
    <div
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col mb-6"
      style={{ width: "182px", height: "164px" }}
    >
      <div className="flex items-start mb-2">
        <div className="bg-blue-100 p-1.5 rounded mr-2 flex-shrink-0">
          <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="white"
              strokeWidth="2"
            >
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <path d="M12 8v8M8 12h8" />
            </svg>
          </div>
        </div>
        <div className="flex-1">
          <div className="text-xs text-blue-600 mb-0.5">
            {job.promoted && "Promoted"}
          </div>
          <h3 className="font-medium text-sm">{job.title}</h3>
          <p className="text-gray-600 text-xs">{job.company}</p>
        </div>
      </div>

      <div className="text-gray-600 text-xs mb-1 flex items-center">
        <MapPin size={12} className="mr-1 text-gray-400" />
        <span>{job.location}</span>
      </div>

      <div className="text-gray-600 text-xs mb-auto flex items-center">
        <Clock size={12} className="mr-1 text-gray-400" />
        <span>
          {job.postedAgo} | {job.applicants} applicants
        </span>
      </div>

      <div className="flex mt-2">
        <button className="bg-blue-600 text-white px-2 py-1 rounded text-xs flex-1 transition hover:bg-blue-700">
          Apply Now
        </button>
        <button className="ml-2 border border-gray-300 rounded p-1 text-gray-400 hover:text-gray-600 hover:border-gray-400">
          <Bookmark size={14} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header/Navigation Bar - CORRECTLY Single line navigation */}
      <header className="bg-white border-b border-gray-200 h-16">
        <div className="max-w-screen-xl mx-auto px-4 h-full">
          <div className="flex items-center h-full">
            <div className="flex-shrink-0 mr-4">
              <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
            <nav className="flex items-center">
              <a
                href="#"
                className="text-gray-600 text-sm font-normal h-16 flex items-center px-2"
              >
                Find Jobs
              </a>
              <a
                href="#"
                className="text-gray-600 text-sm font-normal h-16 flex items-center px-2"
              >
                Top Companies
              </a>
              <a
                href="#"
                className="text-gray-600 text-sm font-normal h-16 flex items-center px-2"
              >
                Job Tracker
              </a>
              <a
                href="#"
                className="text-gray-600 text-sm font-normal h-16 flex items-center px-2"
              >
                My Calendar
              </a>
              <a
                href="#"
                className="text-gray-600 text-sm font-normal h-16 flex items-center px-2"
              >
                Documents
              </a>
              <a
                href="#"
                className="text-gray-600 text-sm font-normal h-16 flex items-center px-2"
              >
                Messages
              </a>
              <a
                href="#"
                className="text-gray-600 text-sm font-normal h-16 flex items-center px-2"
              >
                Notifications
              </a>
            </nav>
            <div className="flex items-center ml-auto">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={16} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-64 h-10 pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm"
                  placeholder="Search"
                />
              </div>
              <div className="ml-4 flex items-center">
                <button className="bg-blue-600 text-white px-4 rounded text-sm font-medium h-10">
                  Resume Builder
                </button>
                <div className="h-8 w-8 rounded-full ml-4 bg-blue-500 flex items-center justify-center text-white">
                  U
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 py-6">
        <div className="flex">
          {/* Left Sidebar - Fixed width */}
          <div className="w-64 mr-8">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-4">
              <div className="relative">
                <div className="h-24 bg-blue-800"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-12">
                  <div className="bg-white p-1 rounded-full">
                    <img
                      className="h-24 w-24 rounded-full"
                      src="/api/placeholder/96/96"
                      alt="Albert Flores"
                    />
                  </div>
                </div>
              </div>

              <div className="px-4 pt-16 pb-4 text-center">
                <h2 className="text-lg font-semibold text-gray-800">
                  Albert Flores
                </h2>
                <div className="text-xs text-gray-600 mt-1">
                  Senior Product Designer | UI/UX
                  <br />
                  Designer | Graphic Designer | Web
                  <br />
                  Designer
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Clinton, Maryland
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
              <div className="flex justify-between items-center mb-2">
                <div className="text-sm text-gray-600">Profile Visitors</div>
                <div className="text-blue-600 font-medium">140</div>
              </div>
              <div className="flex justify-between items-center mb-2">
                <div className="text-sm text-gray-600">Resume Viewers</div>
                <div className="text-blue-600 font-medium">20</div>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-600">My Jobs</div>
                <div className="text-blue-600 font-medium">88</div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="flex justify-between items-center">
                <h3 className="font-medium text-gray-800">My calendar</h3>
                <ChevronDown size={16} className="text-gray-400" />
              </div>
              <div className="text-sm text-gray-600 mt-1">
                Upcoming Interviews
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-2xl font-bold">
                Find your Dream Job,{" "}
                <span className="text-blue-600">Albert!</span>
              </h1>
              <p className="text-gray-600 text-sm">
                Explore the latest job openings and apply for the best
                opportunities available today!
              </p>
            </div>

            {/* Search Box - Same height inputs and button */}
            <div className="mb-8">
              <div className="flex mb-4">
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 h-10 text-sm mr-2"
                  placeholder="Job Title, Company, or Keywords"
                  value={searchKeywords}
                  onChange={(e) => setSearchKeywords(e.target.value)}
                />

                <div className="w-60 mx-2">
                  <div className="flex items-center border border-gray-300 rounded-lg px-4 h-10 text-sm">
                    <span className="text-gray-600">Select Location</span>
                    <ChevronDown size={16} className="ml-auto text-gray-400" />
                  </div>
                </div>

                <div className="w-48 mr-2">
                  <div className="flex items-center border border-gray-300 rounded-lg px-4 h-10 text-sm">
                    <span className="text-gray-600">Job Type</span>
                    <ChevronDown size={16} className="ml-auto text-gray-400" />
                  </div>
                </div>

                <button className="bg-blue-600 text-white px-6 h-10 rounded-lg flex items-center justify-center hover:bg-blue-700">
                  <Search size={18} className="mr-2" />
                  Search
                </button>
              </div>

              <div>
                <span className="text-sm text-gray-600 mr-2">Similar:</span>
                <button className="inline-block border border-gray-300 rounded-md px-3 py-1 text-sm text-gray-600 mr-2 hover:bg-gray-50">
                  Frontend
                </button>
                <button className="inline-block border border-gray-300 rounded-md px-3 py-1 text-sm text-gray-600 mr-2 hover:bg-gray-50">
                  Backend
                </button>
                <button className="inline-block border border-gray-300 rounded-md px-3 py-1 text-sm text-gray-600 hover:bg-gray-50">
                  Graphic Designer
                </button>
              </div>
            </div>

            {/* Featured Jobs */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  Featured Jobs
                </h2>
                <a href="#" className="text-blue-600 text-sm">
                  See Featured Jobs
                </a>
              </div>
              <div className="flex space-x-4">
                {featuredJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            </div>

            {/* Recommended Jobs */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  Recommended Jobs
                </h2>
                <a href="#" className="text-blue-600 text-sm">
                  See Recommended Jobs
                </a>
              </div>
              <div className="flex space-x-4">
                {recommendedJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default JobDashboard;
