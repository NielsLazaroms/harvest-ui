import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { Badge } from '../badge';
import { Button } from '../button';
import { Card } from './card';

const meta: Meta<Card> = {
  title: 'Harvest/Card',
  component: Card,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [Badge, Button] })],
  args: { heading: 'Autumn squash' },
  render: (args) => ({
    props: args,
    template: `
      <div class="max-w-sm">
        <hv-card [heading]="heading">
          <span hvBadge cardAside [data]="{ tone: 'neutral' }">October</span>
          Dense, sweet and keeps all winter. Harvested from the south field.
          <button cardFooter hvButton [data]="{ size: 'sm', variant: 'ghost' }">Read more</button>
        </hv-card>
      </div>`,
  }),
};
export default meta;

type Story = StoryObj<Card>;

export const Default: Story = {};

export const WithoutHeading: Story = {
  args: { heading: '' },
  render: (args) => ({
    props: args,
    template: `
      <div class="max-w-sm">
        <hv-card [heading]="heading">A plain surface with nothing but body text.</hv-card>
      </div>`,
  }),
};
