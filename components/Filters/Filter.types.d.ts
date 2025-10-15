import type { ReactNode } from "react";
export interface FilterInterface {
    key: string;
    label: string;
    filter: ReactNode;
    disabled?: boolean;
}
export interface AppliedFilterInterface {
    key: string;
    label: string;
    onRemove: () => void;
    filterContent?: React.ReactNode;
}
export interface FiltersProps {
    queryValue?: string;
    queryPlaceholder?: string;
    focused?: boolean;
    filters: FilterInterface[];
    appliedFilters?: AppliedFilterInterface[];
    onQueryChange: (queryValue: string) => void;
    onQueryClear: () => void;
    onClearAll: () => void;
    children?: ReactNode;
}
//# sourceMappingURL=Filter.types.d.ts.map