import React from "react";
import type { AppliedFilterInterface, FilterInterface } from "./IndexFilter.types";
import type { OpenFilterState } from "./IndexFilters";
export interface FilterActionsProps {
    portals: Record<string, boolean>;
    menuFilterPortalId: string;
    setOpenFilter: (filter: OpenFilterState | null) => void;
    pendingFilters: FilterInterface[];
    appliedFilters: AppliedFilterInterface[];
    stableOrder: string[];
    availableFilters: FilterInterface[];
    onClearAll: () => void;
}
export declare const FilterActions: React.FC<FilterActionsProps>;
//# sourceMappingURL=IndexFiltersActions.d.ts.map