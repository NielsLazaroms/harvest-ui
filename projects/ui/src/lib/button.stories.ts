import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Button } from './button';

const meta: Meta<Button> = {
  title: 'Harvest/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    classes: { table: { disable: true } },
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
  },
  args: { variant: 'primary', size: 'md', disabled: false },
  render: (args) => ({
    props: args,
    template: `<hv-button [variant]="variant" [size]="size" [disabled]="disabled">Harvest now</hv-button>`,
  }),
};
export default meta;

type Story = StoryObj<Button>;

export const Primary: Story = {};

export const Secondary: Story = { args: { variant: 'secondary' } };

export const Ghost: Story = { args: { variant: 'ghost' } };

export const Disabled: Story = { args: { disabled: true } };

export const Sizes: Story = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <hv-button size="sm">Small</hv-button>
        <hv-button size="md">Medium</hv-button>
        <hv-button size="lg">Large</hv-button>
      </div>`,
  }),
};
