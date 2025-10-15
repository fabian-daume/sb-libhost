export interface CheckboxProps {
    /**
     * The id attribute of the checkbox input.
     */
    id?: string;
    /**
     * Label to be displayed next to the checkbox.
     */
    label?: React.ReactNode;
    /**
     * The name attribute of the checkbox input.
     */
    name?: string;
    /**
     * The value attribute of the checkbox input.
     */
    value?: string;
    /**
     * Whether the checkbox is checked, unchecked or in an indeterminate state.
     */
    checked?: boolean | "indeterminate";
    /**
     * Whether the checkbox is disabled.
     */
    disabled?: boolean;
    /**
     * Whether the checkbox is marked as aria-invalid.
     */
    ariaInvalid?: boolean;
    /**
     * Callback called when the checkbox value changes.
     * @param value - the new checked state
     * @param id - the id of the checkbox input
     */
    onChange?: (value: boolean, id: string) => void;
    /**
     * Callback called when the checkbox receives focus.
     */
    onFocus?: (event?: React.FocusEvent) => void;
    /**
     * Callback called when the checkbox loses focus.
     */
    onBlur?: (event?: React.FocusEvent) => void;
    /**
     * Additional CSS class name for the checkbox container
     */
    className?: string;
    /**
     * The id of the element that this checkbox controls (aria-controls).
     */
    ariaControls?: string;
    /**
     * Additional element IDs that describe the checkbox (aria-describedby).
     */
    ariaDescribedBy?: string;
    /**
     * Help text to display below the checkbox.
     */
    helpText?: React.ReactNode;
}
//# sourceMappingURL=Checkbox.types.d.ts.map