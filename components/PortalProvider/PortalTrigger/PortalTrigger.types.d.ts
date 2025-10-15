export interface PortalTriggerProps {
    id: string;
    triggerType?: "click" | "hover";
    children: React.ReactElement;
    closeOnOpenId?: string | string[] | "all";
    position?: string;
    isFixed?: boolean;
    manualPosition?: {
        top?: number;
        left?: number;
        bottom?: number;
        right?: number;
    };
    openTimeout?: number;
    closeTimeout?: number;
    onOpen?: () => void;
}
//# sourceMappingURL=PortalTrigger.types.d.ts.map