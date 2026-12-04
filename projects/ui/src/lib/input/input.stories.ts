import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Input } from './input';

const meta: Meta<Input> = {
  title: 'Harvest/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: { type: { control: 'inline-radio', options: ['text', 'email', 'password'] } },
  args: {
    label: 'Email address',
    placeholder: 'you@harvest.example',
    hint: 'We only use this for the weekly crop letter.',
    type: 'email',
    disabled: false,
    value: '',
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="max-w-xs">
        <hv-input
          [label]="label"
          [placeholder]="placeholder"
          [hint]="hint"
          [type]="type"
          [disabled]="disabled"
          [value]="value" />
      </div>`,
  }),
};
export default meta;

type Story = StoryObj<Input>;

export const Default: Story = {};

export const Prefilled: Story = { args: { value: 'grower@harvest.example' } };

export const Disabled: Story = { args: { disabled: true } };
