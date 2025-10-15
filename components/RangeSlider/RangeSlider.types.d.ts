export interface Action {
    onAction: () => void;
    content: React.ReactNode;
}
export interface RangeSliderProps {
    label: React.ReactNode;
    labelAction?: Action;
    labelHidden?: boolean;
    id?: string;
    value: number | [number, number];
    min?: number;
    max?: number;
    step?: number;
    output?: boolean;
    helpText?: React.ReactNode;
    error?: any;
    disabled?: boolean;
    prefix?: React.ReactNode;
    suffix?: React.ReactNode;
    onChange: (value: number | [number, number], id: string) => void;
    onFocus?: () => void;
    onBlur?: () => void;
}
//# sourceMappingURL=RangeSlider.types.d.ts.map