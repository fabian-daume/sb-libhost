import type { ReactNode } from "react";
/**
 * Allgemeine Props für alle Tag-Varianten.
 */
export interface BaseTagProps {
    children: ReactNode;
    accessibilityLabel?: string;
    disabled?: boolean;
    size?: "large";
}
/**
 * Ein Tag mit einer Klick-Funktion.
 */
export interface ClickableTagProps extends BaseTagProps {
    onClick?: () => void;
    onRemove?: never;
    url?: never;
}
/**
 * Ein Tag, der entfernt werden kann.
 */
export interface RemovableTagProps extends BaseTagProps {
    onRemove: () => void;
    onClick?: never;
    url?: never;
}
/**
 * Ein Tag, der zu einer URL navigiert.
 */
export interface LinkTagProps extends BaseTagProps {
    url: string;
    onClick?: never;
    onRemove?: never;
}
/**
 * Eine Union-Typ-Definition, die Links mit Entfern-Funktion ermöglicht.
 */
export interface RemovableLinkTagProps extends BaseTagProps {
    url: string;
    onRemove: () => void;
    onClick?: never;
}
/**
 * Eine Union-Typ, der alle möglichen Kombinationen von Tag-Props definiert.
 * Die Props sind so konfiguriert, dass sie sich gegenseitig ausschließen.
 */
export type TagProps = ClickableTagProps | RemovableTagProps | LinkTagProps | RemovableLinkTagProps | BaseTagProps;
//# sourceMappingURL=Tag.types.d.ts.map