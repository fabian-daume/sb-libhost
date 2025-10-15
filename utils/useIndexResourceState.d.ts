import type { SelectionType } from "../components/IndexTable/IndexTable.types";
interface UseIndexResourceStateReturn {
    selectedResources: string[];
    allResourcesSelected: boolean;
    handleSelectionChange: (selectionType: SelectionType, toggleType: boolean, selection?: string | Range) => void;
    handleSingleSelection: (id: string, checked: boolean, position?: number) => void;
    setSelectedResources: React.Dispatch<React.SetStateAction<string[]>>;
}
export declare function useIndexResourceState(resources: {
    id: string;
}[]): UseIndexResourceStateReturn;
export {};
//# sourceMappingURL=useIndexResourceState.d.ts.map