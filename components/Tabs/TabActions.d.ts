import React from "react";
import type { TabAction } from "./Tab.types";
interface TabActionsProps {
    actions: TabAction[];
    tabContent: React.ReactNode;
    onClose: () => void;
    tabIndex: number;
    onDeleteRequest: (tabIndex: number) => void;
    deleteViewPortalId: string;
}
declare const TabActions: React.FC<TabActionsProps>;
export default TabActions;
//# sourceMappingURL=TabActions.d.ts.map