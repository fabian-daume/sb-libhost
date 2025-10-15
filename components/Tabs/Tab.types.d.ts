export interface TabAction {
    type: "rename" | "duplicate" | "delete";
    onAction?: () => void;
    onPrimaryAction?: (value: string) => Promise<boolean>;
}
export interface TabProps {
    /**
     * The content to display as the label of the tab.
     */
    content: React.ReactNode;
    /**
     * The index of the tab.
     */
    index: number;
    /**
     * Optional callback invoked when the tab action is triggered.
     */
    onAction?: () => void;
    /**
     * The unique identifier for the tab.
     */
    id: string;
    /**
     * Whether the tab is locked (cannot be modified).
     */
    isLocked?: boolean;
    /**
     * Actions available for this tab.
     */
    actions?: TabAction[];
}
//# sourceMappingURL=Tab.types.d.ts.map