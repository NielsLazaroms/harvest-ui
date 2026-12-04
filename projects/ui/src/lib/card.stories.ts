import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { Badge } from './badge';
import { Button } from './button';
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
          <hv-badge cardAside tone="neutral">October</hv-badge>
          Dense, sweet and keeps all winter. Harvested from the south field.
          <hv-button cardFooter size="sm" variant="ghost">Read more</hv-button>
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
