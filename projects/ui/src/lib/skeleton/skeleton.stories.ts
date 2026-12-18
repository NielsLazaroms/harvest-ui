import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Skeleton } from './skeleton';
import type { SkeletonShape } from './skeletonTypes';

type SkeletonStoryArgs = {
  shape: SkeletonShape;
  class: string;
};

const meta: Meta<SkeletonStoryArgs> = {
  title: 'Harvest/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  argTypes: {
    shape: { control: 'inline-radio', options: ['line', 'block', 'circle'] },
  },
  args: { shape: 'line', class: '' },
  render: ({ shape, class: cssClass }) => ({
    props: { shape, cssClass },
    template: `<hv-skeleton [shape]="shape" [class]="cssClass" />`,
  }),
};
export default meta;

type Story = StoryObj<SkeletonStoryArgs>;

export const Line: Story = {};

export const Block: Story = { args: { shape: 'block' } };

export const Circle: Story = { args: { shape: 'circle' } };

/** Size a line with your own `w-*`: a paragraph reads better with a ragged last line. */
export const Paragraph: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="flex max-w-sm flex-col gap-2">
        <hv-skeleton />
        <hv-skeleton />
        <hv-skeleton class="w-2/3" />
      </div>
    `,
    moduleMetadata: { imports: [Skeleton] },
  }),
};

/** What it is for: the shape of a card that has not arrived yet. */
export const CardPlaceholder: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="flex max-w-sm flex-col gap-3 rounded-card border border-border bg-surface p-5">
        <div class="flex items-center gap-3">
          <hv-skeleton shape="circle" />
          <hv-skeleton class="w-32" />
        </div>
        <hv-skeleton shape="block" />
      </div>
    `,
    moduleMetadata: { imports: [Skeleton] },
  }),
};
