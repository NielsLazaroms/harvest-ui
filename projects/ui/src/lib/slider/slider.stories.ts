import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Slider } from './slider';
import type { SliderSize } from './sliderTypes';

type SliderStoryArgs = {
  checked: boolean;
  size: SliderSize;
  disabled: boolean;
  class: string;
};

const meta: Meta<SliderStoryArgs> = {
  title: 'Harvest/Slider',
  component: Slider,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { checked: false, size: 'md', disabled: false, class: '' },
  render: ({ class: cssClass, ...args }) => ({
    props: { ...args, cssClass },
    template: `
      <button hvSlider [checked]="checked" [size]="size" [disabled]="disabled" [class]="cssClass">
        Donkere modus
      </button>`,
  }),
};
export default meta;

type Story = StoryObj<SliderStoryArgs>;

export const Off: Story = {};

export const On: Story = { args: { checked: true } };

/** Sets the native `disabled` attribute, so the click never reaches the switch. */
export const Disabled: Story = { args: { disabled: true } };

export const Sizes: Story = {
  render: () => ({
    template: `
      <div class="flex items-center gap-6">
        <button hvSlider size="sm" [checked]="true">Klein</button>
        <button hvSlider size="md" [checked]="true">Midden</button>
        <button hvSlider size="lg" [checked]="true">Groot</button>
      </div>
    `,
    moduleMetadata: { imports: [Slider] },
  }),
};

/** Without content it needs a label of its own, or a screen reader announces nothing. */
export const WithoutLabel: Story = {
  render: () => ({
    template: `<button hvSlider aria-label="Donkere modus"></button>`,
    moduleMetadata: { imports: [Slider] },
  }),
};
