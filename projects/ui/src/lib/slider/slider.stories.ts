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
  parameters: { controls: { disable: true } },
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
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `<button hvSlider aria-label="Donkere modus"></button>`,
    moduleMetadata: { imports: [Slider] },
  }),
};

/** Two optional slots inside the knob. Project nothing and the knob stays plain. */
export const WithIcons: Story = {
  args: { size: 'md' },
  render: ({ class: cssClass, ...args }) => ({
    props: { ...args, cssClass },
    template: `
      <button
        hvSlider
        [checked]="checked"
        [size]="size"
        [disabled]="disabled"
        [class]="cssClass"
        aria-label="Donkere modus"
      >
        <svg sliderOff viewBox="0 0 20 20" fill="currentColor"><path d="M10 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V1.75A.75.75 0 0 1 10 1Zm0 15a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 16ZM1 10a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 1 10Zm15 0a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 16 10Z" /></svg>
        <svg sliderOn viewBox="0 0 20 20" fill="currentColor"><path d="M9 3a7 7 0 1 0 8 8 5.5 5.5 0 0 1-8-8Z" /></svg>
      </button>`,
  }),
};

/** The three shapes it takes: a label, icons in the knob, or both at once. */
export const LabelAndIcons: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="flex items-center gap-6">
        <button hvSlider [checked]="true">Donker</button>
        <button hvSlider [checked]="true" aria-label="Donkere modus">
          <svg sliderOff viewBox="0 0 20 20" fill="currentColor"><path d="M10 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V1.75A.75.75 0 0 1 10 1Zm0 15a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 16ZM1 10a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 1 10Zm15 0a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 16 10Z" /></svg>
          <svg sliderOn viewBox="0 0 20 20" fill="currentColor"><path d="M9 3a7 7 0 1 0 8 8 5.5 5.5 0 0 1-8-8Z" /></svg>
        </button>
        <button hvSlider [checked]="true">
          <svg sliderOff viewBox="0 0 20 20" fill="currentColor"><path d="M10 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V1.75A.75.75 0 0 1 10 1Zm0 15a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 16ZM1 10a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 1 10Zm15 0a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 16 10Z" /></svg>
          <svg sliderOn viewBox="0 0 20 20" fill="currentColor"><path d="M9 3a7 7 0 1 0 8 8 5.5 5.5 0 0 1-8-8Z" /></svg>
          Donker
        </button>
      </div>
    `,
    moduleMetadata: { imports: [Slider] },
  }),
};
