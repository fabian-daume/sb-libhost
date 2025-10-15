export interface BadgeProps {
    /**
     * The text content to display inside the badge.
     */
    children?: string;
    /**
     * Defines the tone (semantic color) of the badge.
     * @default "info"
     */
    tone?: "info" | "success" | "attention" | "warning" | "critical";
    /**
     * Indicates the progress status represented by the badge.
     */
    progress?: "incomplete" | "partiallyComplete" | "complete";
    /**
     * An optional icon element displayed before the text.
     */
    icon?: React.ReactNode;
    /**
     * Custom override for the tone or progress accessible label.
     */
    toneAndProgressLabelOverride?: string;
}
//# sourceMappingURL=Badge.types.d.ts.map