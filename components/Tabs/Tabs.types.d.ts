import type { TabProps } from "./Tab.types";
export interface TabsProps {
    /**
     * The items that map to each Tab.
     */
    tabs: TabProps[];
    /**
     * Content to display in tabs. This should be an array of React elements
     * that correspond to each tab in the `tabs` prop.
     */
    children?: React.ReactNode;
    /**
     * The index of the currently selected Tab.
     */
    selected: number;
    /**
     * Whether the Tabs are disabled or not.
     */
    disabled?: boolean;
    /**
     * Optional callback invoked when a Tab becomes selected.
     */
    onSelect?: (selectedTabIndex: number) => void;
    /**
     * Whether to show the add new view Tab.
     */
    canCreateNewView?: boolean;
    /**
     * Optional callback invoked when a merchant saves a new view from the Modal.
     */
    onCreateNewView?: (value: string) => Promise<boolean>;
    /**
     * Optional callback invoked when a merchant saves a new view from the Modal.
     */
    saveAsNewViewPortalId?: string;
}
//# sourceMappingURL=Tabs.types.d.ts.map