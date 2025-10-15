export interface PortalElementStyles {
    top?: number;
    left?: number;
    bottom?: number;
    right?: number;
}
export interface TriggerInfo {
    ref: React.RefObject<HTMLElement>;
    type: "click" | "hover";
}
export interface PortalProviderProps {
    triggers: Record<string, TriggerInfo>;
    elementRefs: Record<string, React.RefObject<HTMLDivElement>>;
    openPortalElement: (id: string) => void;
    closePortalElement: (id: string) => void;
    portals: Record<string, boolean>;
    currentPosition: Record<string, string>;
    setCurrentPosition: (id: string, position: string) => void;
    currentStyles: Record<string, PortalElementStyles>;
    setCurrentStyles: (id: string, currentStyles: PortalElementStyles) => void;
    registerTrigger: (id: string, ref: React.RefObject<HTMLElement>, type: "click" | "hover") => void;
    unregisterTrigger: (id: string) => void;
    getPortalElement: (id: string) => HTMLElement | null;
    registerElement: (id: string, ref: React.RefObject<HTMLDivElement>) => void;
    unregisterElement: (id: string) => void;
    startOpenTimeout: (id: string, delay: number) => void;
    cancelOpenTimeout: (id: string) => void;
    startCloseTimeout: (id: string, delay: number) => void;
    cancelCloseTimeout: (id: string) => void;
}
//# sourceMappingURL=PortalProvider.types.d.ts.map