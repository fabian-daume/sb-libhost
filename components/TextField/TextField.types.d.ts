export interface TextFieldProps {
    /**
     * The unique identifier for the text field.
     */
    id?: string;
    /**
     * The label text for the text field.
     */
    label?: string;
    /**
     * Whether the label is hidden.
     */
    labelHidden?: boolean;
    /**
     * Whether to show a required indicator (*) next to the label.
     */
    requiredIndicator?: boolean;
    /**
     * Placeholder text for the text field.
     */
    placeholder?: string;
    /**
     * The current value of the text field.
     */
    value?: string;
    /**
     * The type of input field.
     */
    type?: "text" | "email" | "number" | "integer" | "password" | "search" | "tel" | "url" | "date" | "datetime-local" | "month" | "time" | "week" | "currency";
    /**
     * Whether to select all text when the field receives focus.
     */
    selectOnFocus?: boolean;
    /**
     * Whether to show a clear button.
     */
    clearButton?: boolean;
    /**
     * The autocomplete attribute value.
     */
    autoComplete?: string;
    /**
     * Whether the field should automatically receive focus.
     */
    autoFocus?: boolean;
    /**
     * Whether to enable spell checking.
     */
    spellCheck?: boolean;
    /**
     * Whether the field should be multiline (textarea) and optionally specify number of rows.
     */
    multiline?: boolean | number;
    /**
     * Whether the field is disabled.
     */
    disabled?: boolean;
    /**
     * Whether to show a loading spinner.
     */
    loading?: boolean;
    /**
     * Whether the field is read-only.
     */
    readOnly?: boolean;
    /**
     * Whether the field has an invalid value.
     */
    ariaInvalid?: boolean;
    /**
     * Whether the field's associated content is expanded.
     */
    ariaExpanded?: boolean;
    /**
     * Whether the field is focused.
     */
    focused?: boolean;
    /**
     * Callback when the value changes.
     */
    onChange?: (value: string, id?: string) => void;
    /**
     * Callback when the clear button is clicked.
     */
    onClearButtonClick?: (id?: string) => void;
    /**
     * Callback when the spinner value changes (for number type).
     */
    onSpinnerChange?: (value: string, id?: string) => void;
    /**
     * Callback when the field receives focus.
     */
    onFocus?: (event?: React.FocusEvent) => void;
    /**
     * Callback when the field loses focus.
     */
    onBlur?: (event?: React.FocusEvent) => void;
    /**
     * Callback when a key is pressed.
     */
    onKeyDown?: (event?: React.KeyboardEvent) => void;
    /**
     * Content to display before the input.
     */
    prefix?: React.ReactNode;
    /**
     * Content to display after the input.
     */
    suffix?: React.ReactNode;
    /**
     * Content to display vertically aligned with the input.
     */
    verticalContent?: React.ReactNode;
    /**
     * Help text to display below the field.
     */
    helpText?: React.ReactNode;
    /**
     * Minimum length of the input value.
     */
    minLength?: number;
    /**
     * Maximum length of the input value.
     */
    maxLength?: number;
    /**
     * Minimum value (for number type).
     */
    min?: string | number;
    /**
     * Maximum value (for number type).
     */
    max?: string | number;
    /**
     * Error message to display.
     */
    error?: string | null;
    /**
     * Whether to show a character counter.
     */
    characterCounter?: boolean;
    /**
     * Pattern for input validation.
     */
    pattern?: string;
    /**
     * Action button configuration for the label.
     */
    labelAction?: {
        content: string;
        onClick?: () => void;
    };
    /**
     * ID of the element that labels the field.
     */
    ariaLabelledBy?: string;
    /**
     * ID of the element that describes the field.
     */
    ariaDescribedBy?: string;
    /**
     * ID of the element that owns the field.
     */
    ariaOwns?: string;
    /**
     * ID of the element that the field controls.
     */
    ariaControls?: string;
    /**
     * ID of the active descendant element.
     */
    ariaActiveDescendant?: string;
    /**
     * Autocomplete behavior for the field.
     */
    ariaAutocomplete?: "none" | "inline" | "list" | "both" | undefined;
    /**
     * ARIA role of the field.
     */
    role?: "textbox" | "searchbox" | "combobox" | "listbox";
}
//# sourceMappingURL=TextField.types.d.ts.map