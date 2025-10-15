export interface PaginationProps {
    /**
     * Array of keyCodes for navigating to the next page.
     */
    nextKeys?: number[];
    /**
     * Array of keyCodes for navigating to the previous page.
     */
    previousKeys?: number[];
    /**
     * Tooltip text for the next button.
     */
    nextTooltip?: string;
    /**
     * Tooltip text for the previous button.
     */
    previousTooltip?: string;
    /**
     * Whether the next page is available.
     */
    hasNext?: boolean;
    /**
     * Whether the previous page is available.
     */
    hasPrevious?: boolean;
    /**
     * Accessibility label for the pagination navigation.
     */
    accessibilityLabel?: string;
    /**
     * Label to display between the buttons.
     */
    label?: React.ReactNode;
    /**
     * Callback function to execute on next page action.
     */
    onNext?: () => void;
    /**
     * Callback function to execute on previous page action.
     */
    onPrevious?: () => void;
}
//# sourceMappingURL=Pagination.types.d.ts.map