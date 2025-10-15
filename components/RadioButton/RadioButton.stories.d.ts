import type { Meta, StoryObj } from "@storybook/react";
import RadioButton from "./RadioButton";
/**
 * Storybook-Konfiguration für die `RadioButton`-Komponente.
 *
 * Zeigt, wie die Komponente in verschiedenen Zuständen verwendet werden kann.
 */
declare const meta: Meta<typeof RadioButton>;
export default meta;
type Story = StoryObj<typeof RadioButton>;
/**
 * Story für einen standardmäßigen, nicht ausgewählten Radio-Button.
 */
export declare const Default: Story;
/**
 * Story für einen ausgewählten Radio-Button.
 */
export declare const Checked: Story;
/**
 * Story für einen deaktivierten Radio-Button.
 */
export declare const Disabled: Story;
/**
 * Story für einen ausgewählten und deaktivierten Radio-Button.
 */
export declare const CheckedAndDisabled: Story;
/**
 * Story für einen Radio-Button mit Hilfetext.
 */
export declare const WithHelpText: Story;
/**
 * Story, die eine Gruppe von Radio-Buttons demonstriert.
 *
 * Zeigt, wie die Zustandslogik für die Gruppe funktioniert.
 */
export declare const RadioGroup: Story;
//# sourceMappingURL=RadioButton.stories.d.ts.map