import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Alert } from './alert';
import type { AlertTone } from './alertTypes';

type AlertStoryArgs = {
  tone: AlertTone;
  heading: string;
};

const meta: Meta<AlertStoryArgs> = {
  title: 'Harvest/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    tone: { control: 'inline-radio', options: ['info', 'success', 'warning', 'danger'] },
  },
  args: { tone: 'info', heading: 'Let op' },
  render: ({ tone, heading }) => ({
    props: { tone, heading },
    template: `
      <div class="max-w-md">
        <hv-alert [tone]="tone" [heading]="heading">
          De oogst is binnen. Controleer de cijfers voor je doorgaat.
        </hv-alert>
      </div>`,
  }),
};
export default meta;

type Story = StoryObj<AlertStoryArgs>;

export const Info: Story = {};
export const Success: Story = { args: { tone: 'success', heading: 'Gelukt' } };
export const Warning: Story = { args: { tone: 'warning', heading: 'Bijna vol' } };
export const Danger: Story = { args: { tone: 'danger', heading: 'Mislukt' } };

export const WithoutHeading: Story = { args: { heading: '' } };

export const AllTones: Story = {
  render: () => ({
    template: `
      <div class="flex max-w-md flex-col gap-3">
        <hv-alert tone="info" heading="Info">Een mededeling.</hv-alert>
        <hv-alert tone="success" heading="Gelukt">Alles is verwerkt.</hv-alert>
        <hv-alert tone="warning" heading="Bijna vol">Nog twee plekken vrij.</hv-alert>
        <hv-alert tone="danger" heading="Mislukt">Er ging iets mis.</hv-alert>
      </div>`,
  }),
};
