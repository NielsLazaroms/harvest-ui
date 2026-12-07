import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Button } from './button';
import type { ButtonVariants } from './buttonVariants';

type ButtonStoryArgs = {
  variant: NonNullable<ButtonVariants['variant']>;
  size: NonNullable<ButtonVariants['size']>;
  disabled: boolean;
};

const meta: Meta<ButtonStoryArgs> = {
  title: 'Harvest/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
  },
  args: { variant: 'primary', size: 'md', disabled: false },
  render: ({ variant, size, disabled }) => ({
    props: { data: { variant, size, disabled } },
    template: `<button hvButton [data]="data">Harvest now</button>`,
  }),
};
export default meta;

type Story = StoryObj<ButtonStoryArgs>;

export const Primary: Story = {};

export const Secondary: Story = { args: { variant: 'secondary' } };

export const Ghost: Story = { args: { variant: 'ghost' } };

export const Disabled: Story = { args: { disabled: true } };

export const Sizes: Story = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <button hvButton [data]="{ size: 'sm' }">Small</button>
        <button hvButton [data]="{ size: 'md' }">Medium</button>
        <button hvButton [data]="{ size: 'lg' }">Large</button>
      </div>`,
  }),
};

export const AsLink: Story = {
  render: () => ({
    template: `<a hvButton [data]="{ variant: 'secondary' }" href="#">An anchor, styled as a button</a>`,
  }),
};

export const WithYourOwnClasses: Story = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <button hvButton>Zoals bedoeld</button>
        <button hvButton class="rounded-none">Eigen radius</button>
        <button hvButton class="bg-amber-300 text-surface-foreground">Eigen kleur</button>
      </div>`,
  }),
};
