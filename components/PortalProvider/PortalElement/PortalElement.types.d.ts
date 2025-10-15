export interface PortalElementProps {
    id: string | undefined;
    children: React.ReactNode;
    isFixed?: boolean;
    transitionClassName?: string;
    timeout?: number;
    hasCurtain?: boolean;
    disableScroll?: boolean;
    closeOnOutsideClick?: boolean;
    useFocusTrap?: boolean;
    closeTimeout?: number;
    onClose?: () => void;
}
//# sourceMappingURL=PortalElement.types.d.ts.map