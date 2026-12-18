import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { Badge } from '../badge';
import { Button } from '../button';
import { Card } from './card';

type CardStoryArgs = {
  heading: string;
  class: string;
};

const meta: Meta<CardStoryArgs> = {
  title: 'Harvest/Card',
  component: Card,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Badge, Button] })],
  args: { heading: 'Autumn squash', class: '' },
  render: ({ heading, class: cssClass }) => ({
    props: { heading, cssClass },
    template: `
      <div class="max-w-sm">
        <hv-card [heading]="heading" [class]="cssClass">
          <span hvBadge cardAside [data]="{ tone: 'neutral' }">October</span>
          Dense, sweet and keeps all winter. Harvested from the south field.
          <button cardFooter hvButton [data]="{ size: 'sm', variant: 'ghost' }">Read more</button>
        </hv-card>
      </div>`,
  }),
};
export default meta;

type Story = StoryObj<CardStoryArgs>;

export const Default: Story = {};

export const WithoutHeading: Story = {
  args: { heading: '' },
  render: ({ heading, class: cssClass }) => ({
    props: { heading, cssClass },
    template: `
      <div class="max-w-sm">
        <hv-card [heading]="heading" [class]="cssClass">A plain surface with nothing but body text.</hv-card>
      </div>`,
  }),
};
