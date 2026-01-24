import { useState, useCallback, useMemo } from "react";
import { FilterOptions, GameCategory } from "@/types";
import { PRICE_RANGES } from "@/constants";

const initialFilters: FilterOptions = {
    priceRange: { min: PRICE_RANGES.min, max: PRICE_RANGES.max },
    rating: 0,
    categories: [],
    search: "",
};

export function useFilters() {
    const [filters, setFilters] = useState<FilterOptions>(initialFilters);

    const updatePriceRange = useCallback((min: number, max: number) => {
        setFilters((prev) => ({
            ...prev,
            priceRange: { min, max },
        }));
    }, []);

    const updateRating = useCallback((rating: number) => {
        setFilters((prev) => ({
            ...prev,
            rating,
        }));
    }, []);

    const toggleCategory = useCallback((category: GameCategory) => {
        setFilters((prev) => {
            const exists = prev.categories.includes(category);
            return {
                ...prev,
                categories: exists
                    ? prev.categories.filter((c) => c !== category)
                    : [...prev.categories, category],
            };
        });
    }, []);

    const updateSearch = useCallback((search: string) => {
        setFilters((prev) => ({
            ...prev,
            search,
        }));
    }, []);

    const resetFilters = useCallback(() => {
        setFilters(initialFilters);
    }, []);

    const hasActiveFilters = useMemo(() => {
        return (
            filters.priceRange.min !== PRICE_RANGES.min ||
            filters.priceRange.max !== PRICE_RANGES.max ||
            filters.rating > 0 ||
            filters.categories.length > 0 ||
            filters.search.trim() !== ""
        );
    }, [filters]);

    const activeFilterCount = useMemo(() => {
        let count = 0;
        if (
            filters.priceRange.min !== PRICE_RANGES.min ||
            filters.priceRange.max !== PRICE_RANGES.max
        ) {
            count++;
        }
        if (filters.rating > 0) count++;
        count += filters.categories.length;
        if (filters.search.trim()) count++;
        return count;
    }, [filters]);

    return {
        filters,
        updatePriceRange,
        updateRating,
        toggleCategory,
        updateSearch,
        resetFilters,
        hasActiveFilters,
        activeFilterCount,
    };
}
