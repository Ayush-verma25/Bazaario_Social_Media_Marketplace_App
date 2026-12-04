import React, { useState } from "react";
import { ArrowLeftIcon, FilterIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import ListingCard from "../components/ListingCard";
import FilterSidebar from "../components/FilterSidebar";

const MarketPlace = () => {
  const navigate = useNavigate();
  const [showFilterPhone, setShowFilterPhone] = useState(false);
  const [filters, setFilters] = useState({
    platform: null,
    maxPrice: 100000,
    minFollowers: 0,
    niche: null,
    verified: false,
    monetized: false,
  });
  const [searchParams] = useSearchParams();
  const { listings } = useSelector((state) => state.listing);

  const searchTerm = (searchParams.get("search") || "").trim().toLowerCase();
  const filteredListings = listings.filter((listing) => {
    const matchesSearch =
      !searchTerm ||
      [listing.title, listing.username, listing.platform, listing.niche, listing.description]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(searchTerm));

    return (
      matchesSearch &&
      (!filters.platform || listing.platform === filters.platform) &&
      listing.followers_count >= filters.minFollowers &&
      listing.price <= filters.maxPrice &&
      (!filters.niche || listing.niche === filters.niche) &&
      (!filters.verified || listing.verified) &&
      (!filters.monetized || listing.monetized)
    );
  });

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32">
      <div className="flex items-center justify-between text-slate-500">
        <button
          onClick={() => {
            navigate("/");
            scrollTo(0, 0);
          }}
          className="flex items-center gap-2 py-5"
        >
          <ArrowLeftIcon className="size-4" /> Back to Home
        </button>
        <button
          className="flex sm:hidden items-center gap-2 py-5"
          onClick={() => setShowFilterPhone(true)}
        >
          <FilterIcon className="size-4" />
          Filters
        </button>
      </div>

      <div className="relative flex items-start justify-between gap-8 pb-8">
        <FilterSidebar
          setFilters={setFilters}
          filters={filters}
          setShowFilterPhone={setShowFilterPhone}
          showFilterPhone={showFilterPhone}
        />

        <div className="flex-1 grid xl:grid-cols-2 gap-4">
          {filteredListings
            .sort((a, b) => (a.featured ? -1 : b.featured ? 1 : 0))
            .map((listing, index) => (
              <ListingCard listing={listing} key={index} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default MarketPlace;
