import React from "react";
export interface IndexTableHeadingTitleString {
    title: string;
    id?: string;
    alignment?: "start" | "center" | "end";
}
export interface IndexTableHeadingTitleNode {
    title: React.ReactNode;
    id: string;
    alignment?: "start" | "center" | "end";
}
export type IndexTableHeading = IndexTableHeadingTitleString | IndexTableHeadingTitleNode;
export type SelectionType = "single" | "multi";
export interface PromotedBulkAction {
    /** The content to display inside the button */
    content: string;
    /** Callback when the action is triggered */
    onAction: () => void;
    /** Optional icon to display before the content */
    icon?: string;
    /** If true, renders a destructive action */
    destructive?: boolean;
    /** If true, the action is disabled */
    disabled?: boolean;
}
export interface BulkAction {
    /** The content to display inside the button */
    content: string;
    /** Callback when the action is triggered */
    onAction: () => void;
    /** Optional icon to display before the content */
    icon?: string;
    /** If true, renders a destructive action */
    destructive?: boolean;
    /** If true, the action is disabled */
    disabled?: boolean;
}
export interface IndexTableProps {
    headings: [IndexTableHeading, ...IndexTableHeading[]];
    children?: React.ReactNode;
    emptyState?: React.ReactNode;
    selectable?: boolean;
    itemCount: number;
    selectedItemsCount?: number | "All";
    /** Array of bulk actions that will be shown when rows are selected */
    bulkActions?: BulkAction[];
    /** Array of promoted bulk actions that will be shown when rows are selected */
    promotedBulkActions?: PromotedBulkAction[];
    onSelectionChange?: (selectionType: SelectionType, toggleType: boolean, selection?: string | Range) => void;
}
//# sourceMappingURL=IndexTable.types.d.ts.map