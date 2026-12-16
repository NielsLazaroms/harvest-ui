import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Badge } from './badge';
import type { BadgeVariants } from './badgeVariants';

type BadgeStoryArgs = {
  tone: NonNullable<BadgeVariants['tone']>;
  class: string;
};

const meta: Meta<BadgeStoryArgs> = {
  title: 'Harvest/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    tone: { control: 'inline-radio', options: ['primary', 'neutral'] },
    // The story builds this object from tone, so a control for it would do nothing.
    data: { control: false },
  },
  args: { tone: 'primary', class: '' },
  render: ({ tone, class: cssClass }) => ({
    props: { data: { tone }, cssClass },
    template: `<span hvBadge [data]="data" [class]="cssClass">In season</span>`,
  }),
};
export default meta;

type Story = StoryObj<BadgeStoryArgs>;

export const Primary: Story = {};

export const Neutral: Story = { args: { tone: 'neutral' } };
