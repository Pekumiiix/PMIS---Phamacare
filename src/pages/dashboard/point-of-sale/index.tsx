import { useState } from "react";

import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce";
import { useGetAllDrugs, useSearchDrugs } from "@/hooks/use-drug";

import { QueryStateWrapper } from "../shared/query-state-wrapper";
import { DrugItem } from "./components/drug-item";
import { CurrentSale } from "./sections/current-sale";

export default function PointOfSalePage() {
  const [query, setQuery] = useState("");

  const searchTerm = useDebounce(query, 500);

  const {
    data: allDrugsData,
    isLoading: isLoadingAllDrugs,
    isError: errorFetchingAllDrugs,
    refetch: refetchDrugs,
  } = useGetAllDrugs({ page: 1 });

  const {
    data: searchResult,
    isLoading: isSearching,
    isError: errorSearchingDrugs,
    refetch: refetchSearchResult,
  } = useSearchDrugs({ page: 1, query: searchTerm });

  const isCurrentlySearching = query.trim() !== "";
  const drugsData = isCurrentlySearching ? searchResult : allDrugsData;

  return (
    <div className="w-full flex flex-row bg-muted">
      <div className="basis-3/5 flex flex-col">
        <div className="flex flex-col gap-3 py-5 px-4 bg-white">
          <p className="text-xl font-semibold leading-7 text-[#101828]">
            New Sale
          </p>
          <Input
            placeholder="Search by drug name"
            className="w-full h-12.25 border-[#CFD4DC]"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs leading-4 text-[#5B6474]">All drugs</p>
            <p className="text-xs leading-4 text-[#5B6474]">
              Batch shown is the FEFO pick — earliest expiry first
            </p>
          </div>

          <div className="w-full flex flex-col bg-white border border-[#E3E6EB] rounded-[8px]">
            <QueryStateWrapper
              isLoading={isLoadingAllDrugs || isSearching}
              isError={errorFetchingAllDrugs || errorSearchingDrugs}
              isEmpty={!drugsData?.data.drugs.length}
              loadingText="Loading drugs..."
              errorTitle="Failed to load drugs"
              errorMessage="Something went wrong while fetching drugs. Please try again."
              emptyTitle="No drugs found"
              emptyMessage="There are no drugs available at the moment."
              onRetry={
                isCurrentlySearching ? refetchSearchResult : refetchDrugs
              }
            >
              {drugsData?.data.drugs.map((drug) => (
                <DrugItem key={drug.id} {...drug} />
              ))}
            </QueryStateWrapper>
          </div>
        </div>
      </div>

      <CurrentSale />
    </div>
  );
}
