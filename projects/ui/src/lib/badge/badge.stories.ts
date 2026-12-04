import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Badge } from './badge';
import type { BadgeVariants } from './badgeVariants';

type BadgeStoryArgs = {
  tone: NonNullable<BadgeVariants['tone']>;
};

const meta: Meta<BadgeStoryArgs> = {
  title: 'Harvest/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    tone: { control: 'inline-radio', options: ['primary', 'neutral'] },
  },
  args: { tone: 'primary' },
  render: ({ tone }) => ({
    props: { data: { tone } },
    template: `<span hvBadge [data]="data">In season</span>`,
  }),
};
export default meta;

type Story = StoryObj<BadgeStoryArgs>;

export const Primary: Story = {};

export const Neutral: Story = { args: { tone: 'neutral' } };
