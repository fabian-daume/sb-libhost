type Tone = "subdued" | "info" | "success" | "critical" | "warning";
export interface IconProps {
    /**
     * The className of the SVG icon.
     */
    className?: string;
    /**
     * The source of the icon. Can be a string referring to an SVG symbol ID,
     * or a function that returns a custom SVG element.
     */
    source: string | React.ComponentType<React.SVGProps<SVGSVGElement>> | (() => React.JSX.Element);
    /**
     * The size (width and height) of the icon in pixels.
     * @default 16
     */
    size?: number;
    /**
     * The visual tone or semantic styling of the icon.
     */
    tone?: Tone;
    /**
     * Accessibility label for screen readers.
     */
    accessibilityLabel?: string;
}
export {};
//# sourceMappingURL=Icon.types.d.ts.map