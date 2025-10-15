import type { ReactNode } from "react";
import type { TabProps } from "../Tabs/Tab.types";
export declare enum IndexFiltersMode {
    DEFAULT = "DEFAULT",
    FILTERING = "FILTERING",
    EDITING_COLUMNS = "EDITING_COLUMNS"
}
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
export interface IndexFiltersPrimaryAction {
    type: "save" | "save-as" | "cancel";
    onAction: (name: string) => Promise<boolean>;
    disabled?: boolean;
    loading?: boolean;
}
export interface IndexFiltersCancelAction {
    onAction: () => void;
    disabled?: boolean;
    loading?: boolean;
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
    primaryAction?: IndexFiltersPrimaryAction;
    cancelAction?: IndexFiltersCancelAction;
    children?: ReactNode;
    tabs?: TabProps[];
    selected?: number;
    onSelect?: (selectedTabIndex: number) => void;
    canCreateView?: boolean;
    onCreateNewView?: (value: string) => Promise<boolean>;
}
//# sourceMappingURL=IndexFilter.types.d.ts.map