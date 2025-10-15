import React from "react";
import type { IndexTableProps } from "./IndexTable.types";
declare const IndexTable: React.FC<IndexTableProps> & {
    Row: typeof IndexTableRow;
    Cell: typeof IndexTableCell;
};
declare const IndexTableRow: React.FC<{
    id: string;
    children: React.ReactNode;
    selected?: boolean;
    position?: number;
    selectable?: boolean;
    onSelectionChange?: (id: string, checked: boolean, position?: number) => void;
}>;
declare const IndexTableCell: React.FC<{
    children: React.ReactNode;
}>;
export default IndexTable;
//# sourceMappingURL=IndexTable.d.ts.map