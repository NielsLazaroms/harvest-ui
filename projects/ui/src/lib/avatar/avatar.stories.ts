import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Avatar } from './avatar';
import type { AvatarShape, AvatarSize } from './avatarTypes';

type AvatarStoryArgs = {
  src: string;
  name: string;
  shape: AvatarShape;
  size: AvatarSize;
  class: string;
};

const portrait = 'https://i.pravatar.cc/128?img=47';

const meta: Meta<AvatarStoryArgs> = {
  title: 'Harvest/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    shape: { control: 'inline-radio', options: ['circle', 'square'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  args: { src: portrait, name: 'Niels Lazaroms', shape: 'circle', size: 'md', class: '' },
  render: ({ class: cssClass, ...args }) => ({
    props: { ...args, cssClass },
    template: `<hv-avatar [src]="src" [name]="name" [shape]="shape" [size]="size" [class]="cssClass" />`,
  }),
};
export default meta;

type Story = StoryObj<AvatarStoryArgs>;

export const WithPicture: Story = {};

export const Initials: Story = { args: { src: '' } };

/** A `src` that cannot load falls back to the initials rather than showing a torn image. */
export const BrokenPicture: Story = { args: { src: 'https://example.invalid/missing.jpg' } };

/** The two radius tokens on the same element: `--radius-button` against `--radius-card`. */
export const Square: Story = { args: { shape: 'square' } };

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="flex items-end gap-3">
        <hv-avatar name="Rik van Schaick" size="sm" />
        <hv-avatar name="Niels Lazaroms" size="md" />
        <hv-avatar name="Henk Bakker" size="lg" />
      </div>
    `,
    moduleMetadata: { imports: [Avatar] },
  }),
};
