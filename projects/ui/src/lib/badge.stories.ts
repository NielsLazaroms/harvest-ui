import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Badge } from './badge';

const meta: Meta<Badge> = {
  title: 'Harvest/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    classes: { table: { disable: true } },
    tone: { control: 'inline-radio', options: ['primary', 'neutral'] },
  },
  args: { tone: 'primary' },
  render: (args) => ({
    props: args,
    template: `<hv-badge [tone]="tone">In season</hv-badge>`,
  }),
};
export default meta;

type Story = StoryObj<Badge>;

export const Primary: Story = {};

export const Neutral: Story = { args: { tone: 'neutral' } };
