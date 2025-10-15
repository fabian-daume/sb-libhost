export interface TextProps {
    /**
     * The text alignment.
     */
    alignment?: "start" | "center" | "end" | "justify";
    /**
     * The HTML element to render.
     */
    as: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "strong" | "legend";
    /**
     * Whether to break words at any character.
     */
    breakWord?: boolean;
    /**
     * Whether to display the text as a block element.
     */
    block?: boolean;
    /**
     * The content to display.
     */
    children: React.ReactNode;
    /**
     * The visual tone of the text.
     */
    tone?: "subdued" | "success" | "critical" | "caution";
    /**
     * The font weight of the text.
     */
    fontWeight?: "regular" | "medium" | "semibold" | "bold";
    /**
     * The unique identifier for the text element.
     */
    id?: string;
    /**
     * Whether to use numeric tabular figures.
     */
    numeric?: boolean;
    /**
     * Whether to truncate text with an ellipsis.
     */
    truncate?: boolean;
    /**
     * The typographic variant of the text.
     */
    variant?: "heading3xl" | "heading2xl" | "headingXl" | "headingLg" | "headingMd" | "headingSm" | "headingXs" | "bodyLg" | "bodyMd" | "bodySm" | "bodyXs";
    /**
     * The text decoration line style.
     */
    textDecorationLine?: "line-through";
    /**
     * Whether to visually hide the text while keeping it accessible to screen readers.
     */
    visuallyHidden?: boolean;
    /**
     * Whether to hide the text from screen readers.
     */
    ariaHidden?: boolean;
}
//# sourceMappingURL=Text.types.d.ts.map