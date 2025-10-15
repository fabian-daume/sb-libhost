export interface RadioButtonProps {
    /**
     * The unique identifier for the radio button.
     */
    id?: string;
    /**
     * The label text or content for the radio button.
     */
    label: React.ReactNode;
    /**
     * The name attribute for the radio button input.
     */
    name?: string;
    /**
     * The value attribute for the radio button input.
     */
    value?: string;
    /**
     * Whether the radio button is checked.
     */
    checked?: boolean;
    /**
     * Whether the radio button is disabled.
     */
    disabled?: boolean;
    /**
     * Callback function when the radio button state changes.
     */
    onChange?: (newValue: boolean, id: string) => void;
    /**
     * Callback function when the radio button receives focus.
     */
    onFocus?: (event?: React.FocusEvent) => void;
    /**
     * Callback function when the radio button loses focus.
     */
    onBlur?: (event?: React.FocusEvent) => void;
    /**
     * ID of the element that describes the radio button for accessibility.
     */
    ariaDescribedBy?: string;
    /**
     * Additional help text displayed below the radio button.
     */
    helpText?: React.ReactNode;
}
//# sourceMappingURL=RadioButton.types.d.ts.map