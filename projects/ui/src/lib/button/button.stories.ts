import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Button } from './button';
import { buttonVariants, type ButtonVariants } from './buttonVariants';

type ButtonStoryArgs = {
  variant: NonNullable<ButtonVariants['variant']>;
  size: NonNullable<ButtonVariants['size']>;
  disabled: boolean;
  class: string;
};

const meta: Meta<ButtonStoryArgs> = {
  title: 'Harvest/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'] },
    disabled: { control: 'boolean' },
    // The story builds this object from the three above, so a control would do nothing.
    data: { control: false },
  },
  args: { variant: 'primary', size: 'md', disabled: false, class: '' },
  render: ({ variant, size, disabled, class: cssClass }) => ({
    props: { data: { variant, size, disabled }, cssClass },
    template: `<button hvButton [data]="data" [class]="cssClass">Harvest now</button>`,
  }),
};
export default meta;

type Story = StoryObj<ButtonStoryArgs>;

export const Primary: Story = {};

export const Secondary: Story = { args: { variant: 'secondary' } };

export const Ghost: Story = { args: { variant: 'ghost' } };

export const Disabled: Story = { args: { disabled: true } };

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <button hvButton [data]="{ size: 'sm' }">Small</button>
        <button hvButton [data]="{ size: 'md' }">Medium</button>
        <button hvButton [data]="{ size: 'lg' }">Large</button>
        <button hvButton [data]="{ size: 'xl' }">Extra large</button>
      </div>`,
  }),
};

/**
 * The component only matches a native `button`. Something that navigates should stay
 * an anchor, so for that case take the classes straight from the recipe: same single
 * source of truth, no second component.
 */
export const LinkWearingTheButtonClasses: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { linkClass: buttonVariants({ variant: 'secondary' }) },
    template: `<a [class]="linkClass" href="#">A link, wearing the button's classes</a>`,
  }),
};

export const WithYourOwnClasses: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <button hvButton>Zoals bedoeld</button>
        <button hvButton class="rounded-none">Eigen radius</button>
        <button hvButton class="bg-amber-300 text-surface-foreground">Eigen kleur</button>
      </div>`,
  }),
};
