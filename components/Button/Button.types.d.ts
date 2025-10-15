export interface ButtonProps {
    children?: React.ReactNode;
    id?: string;
    tone?: "critical" | "fg-dark";
    variant?: "primary" | "secondary" | "tertiary" | "plain";
    fullWidth?: boolean;
    disclosure?: boolean | "up" | "down" | "select";
    icon?: any;
    style?: React.CSSProperties;
    onClick?: (() => unknown) | undefined;
    onFocus?: (event?: React.FocusEvent) => void;
    submit?: boolean;
    disabled?: boolean;
    loading?: boolean;
    ariaControls?: string;
    ariaExpanded?: boolean;
    ariaDescribedBy?: string;
    ariaChecked?: "false" | "true";
    ariaLabel?: string;
    accessibilityLabel?: string;
    onMouseEnter?: () => void;
    onTouchStart?: () => void;
    role?: string;
}
//# sourceMappingURL=Button.types.d.ts.map