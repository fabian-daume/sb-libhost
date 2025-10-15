/**
 * Common properties for a banner action.
 */
export interface Action {
    /**
     * The content to display in the action button.
     */
    content: string;
    /**
     * The callback to be triggered when the action button is clicked.
     */
    onAction: () => void;
}
/**
 * An action that can be disabled.
 */
export interface DisableableAction extends Action {
    /**
     * Whether the action is disabled.
     */
    disabled?: boolean;
}
/**
 * An action that can show a loading state.
 */
export interface LoadableAction extends Action {
    /**
     * Whether the action is in a loading state.
     */
    loading?: boolean;
}
/**
 * Properties for the Banner component.
 */
export interface BannerProps {
    /**
     * Title content for the banner.
     */
    title?: string;
    /**
     * Status icon to display in the banner.
     */
    icon?: string;
    /**
     * Renders the banner without a status icon.
     */
    hideIcon?: boolean;
    /**
     * Sets the status of the banner.
     */
    tone?: "success" | "info" | "warning" | "critical";
    /**
     * The child elements to render in the banner.
     */
    children?: React.ReactNode;
    /**
     * The primary action for the banner.
     */
    action?: DisableableAction & LoadableAction;
    /**
     * The secondary action for the banner.
     */
    secondaryAction?: Action;
    /**
     * Callback when banner is dismissed.
     */
    onDismiss?: () => void;
}
//# sourceMappingURL=Banner.types.d.ts.map