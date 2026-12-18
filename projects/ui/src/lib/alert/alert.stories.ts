import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Alert } from './alert';
import type { AlertTone } from './alertTypes';

type AlertStoryArgs = {
  tone: AlertTone;
  heading: string;
  duration: number;
  dismissible: boolean;
  closeLabel: string;
  class: string;
};

const meta: Meta<AlertStoryArgs> = {
  title: 'Harvest/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    tone: { control: 'inline-radio', options: ['info', 'success', 'warning', 'danger'] },
    duration: { control: { type: 'number', step: 500 } },
  },
  args: {
    tone: 'info',
    heading: 'Let op',
    duration: 0,
    dismissible: false,
    closeLabel: 'Sluiten',
    class: '',
  },
  render: ({ class: cssClass, ...args }) => ({
    props: { ...args, cssClass },
    template: `
      <div class="max-w-md">
        <hv-alert
          [tone]="tone"
          [heading]="heading"
          [duration]="duration"
          [dismissible]="dismissible"
          [closeLabel]="closeLabel"
          [class]="cssClass"
        >
          Je wijzigingen zijn nog niet opgeslagen.
        </hv-alert>
      </div>`,
  }),
};
export default meta;

type Story = StoryObj<AlertStoryArgs>;

export const Info: Story = {};

export const Success: Story = {
  args: { tone: 'success', heading: 'Gelukt' },
  render: ({ class: cssClass, ...args }) => ({
    props: { ...args, cssClass },
    template: `
      <div class="max-w-md">
        <hv-alert
          [tone]="tone"
          [heading]="heading"
          [duration]="duration"
          [dismissible]="dismissible"
          [closeLabel]="closeLabel"
          [class]="cssClass"
        >
          Opgeslagen.
        </hv-alert>
      </div>`,
  }),
};

export const Warning: Story = {
  args: { tone: 'warning', heading: 'Bijna vol' },
  render: ({ class: cssClass, ...args }) => ({
    props: { ...args, cssClass },
    template: `
      <div class="max-w-md">
        <hv-alert
          [tone]="tone"
          [heading]="heading"
          [duration]="duration"
          [dismissible]="dismissible"
          [closeLabel]="closeLabel"
          [class]="cssClass"
        >
          Nog 2 plekken beschikbaar.
        </hv-alert>
      </div>`,
  }),
};

export const Danger: Story = {
  args: { tone: 'danger', heading: 'Mislukt' },
  render: ({ class: cssClass, ...args }) => ({
    props: { ...args, cssClass },
    template: `
      <div class="max-w-md">
        <hv-alert
          [tone]="tone"
          [heading]="heading"
          [duration]="duration"
          [dismissible]="dismissible"
          [closeLabel]="closeLabel"
          [class]="cssClass"
        >
          Opslaan is mislukt. Probeer het opnieuw.
        </hv-alert>
      </div>`,
  }),
};

export const WithoutHeading: Story = { args: { heading: '' } };

export const WithAction: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="max-w-md">
        <hv-alert tone="info" heading="Let op">
          Je wijzigingen zijn nog niet opgeslagen.
          <button alertAction class="underline">Nu opslaan</button>
        </hv-alert>
      </div>`,
  }),
};

/** Opt in with `dismissible`. It is a real button, so Tab reaches it and Enter presses it. */
export const Dismissible: Story = { args: { dismissible: true } };

/** The bar drains over `duration`, then the alert hides itself. Hover to pause it. */
export const Countdown: Story = {
  args: { tone: 'success', heading: 'Gelukt', duration: 6000 },
  render: ({ class: cssClass, ...args }) => ({
    props: { ...args, cssClass },
    template: `
      <div class="max-w-md">
        <hv-alert
          [tone]="tone"
          [heading]="heading"
          [duration]="duration"
          [dismissible]="dismissible"
          [closeLabel]="closeLabel"
          [class]="cssClass"
        >
          Opgeslagen. Deze melding verdwijnt vanzelf.
        </hv-alert>
      </div>`,
  }),
};

export const AllTones: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="flex max-w-md flex-col gap-3">
        <hv-alert tone="info" heading="Let op">Je wijzigingen zijn nog niet opgeslagen.</hv-alert>
        <hv-alert tone="success" heading="Gelukt">Opgeslagen.</hv-alert>
        <hv-alert tone="warning" heading="Bijna vol">Nog 2 plekken beschikbaar.</hv-alert>
        <hv-alert tone="danger" heading="Mislukt">Opslaan is mislukt. Probeer het opnieuw.</hv-alert>
      </div>`,
  }),
};
