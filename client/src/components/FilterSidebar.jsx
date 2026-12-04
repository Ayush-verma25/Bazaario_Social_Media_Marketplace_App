import { ChevronDown, Filter, X } from "lucide-react";
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

const FilterSidebar = ({
  showFilterPhone,
  setShowFilterPhone,
  filters,
  setFilters,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const [platformOpen, setPlatformOpen] = useState(true);

  const onChangeSearch = (e) => {
    const value = e.target.value;
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);
      if (value) {
        nextParams.set("search", value);
      } else {
        nextParams.delete("search");
      }
      return nextParams;
    });
  };

  const platforms = ["instagram", "youtube", "tiktok", "twitch", "pinterest"];

  return (
    <div
      className={`${showFilterPhone ? "max-sm:fixed" : "max-sm:hidden"} max-sm:inset-0 z-100 max-sm:h-screen max-sm:overflow-scroll bg-white rounded-lg shadow-sm border border-gray-200 h-fit sticky top-24 md:min-w-[300px]`}
    >
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-700">
            <Filter className="size-4" />
            <h3 className="font-semibold">Filter</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFilterPhone(false)}
              className="sm:hidden rounded p-1 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
              aria-label="Close filters"
            >
              <X className="size-5" />
            </button>

            <button
              type="button"
              onClick={() => setShowFilterPhone(false)}
              className="sm:hidden text-sm border text-gray-700 px-3 py-1 rounded"
            >
              Apply
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6 sm:max-h-[calc(100vh-200px)] overflow-y-scroll no-scrollbar">
        {/* Search Bar */}

        <div className="flex items-center justify-between">
          <input
            type="text"
            placeholder="Search by username, platform, niche, etc."
            className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md outline-indigo-500"
            onChange={onChangeSearch}
            value={search}
          />
        </div>
        {/* Platform Filter */}
        <div>
          <button
            type="button"
            onClick={() => setPlatformOpen((isOpen) => !isOpen)}
            className="flex items-center justify-between w-full mb-3"
            aria-expanded={platformOpen}
          >
            <span>Platform</span>
            <ChevronDown
              className={`size-4 transition-transform ${platformOpen ? "rotate-180" : ""}`}
            />
          </button>
          {platformOpen && (
            <div className="space-y-2">
              {platforms.map((platform) => (
                <label
                  key={platform}
                  className="flex items-center gap-2 text-sm capitalize text-gray-700"
                >
                  <input
                    type="radio"
                    name="platform"
                    checked={filters.platform === platform}
                    onChange={() =>
                      setFilters((currentFilters) => ({
                        ...currentFilters,
                        platform,
                      }))
                    }
                  />
                  {platform}
                </label>
              ))}
              {filters.platform && (
                <button
                  type="button"
                  onClick={() =>
                    setFilters((currentFilters) => ({
                      ...currentFilters,
                      platform: null,
                    }))
                  }
                  className="text-xs text-indigo-600 hover:text-indigo-800"
                >
                  Clear platform
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
