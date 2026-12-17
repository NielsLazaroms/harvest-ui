import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Button } from './button';
import { buttonVariants, type ButtonVariants } from './buttonVariants';

type ButtonStoryArgs = {
  variant: NonNullable<ButtonVariants['variant']>;
  size: NonNullable<ButtonVariants['size']>;
  disabled: boolean;
  class: string;
  onClick: () => void;
};

const meta: Meta<ButtonStoryArgs> = {
  title: 'Harvest/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'] },
    disabled: { control: 'boolean' },
    // The story builds this object from the three above, so a control would do nothing.
    data: { control: false },
    // Not an input of the component: a spy, so a play function can check the click.
    onClick: { table: { disable: true } },
  },
  args: { variant: 'primary', size: 'md', disabled: false, class: '', onClick: fn() },
  render: ({ variant, size, disabled, class: cssClass, onClick }) => ({
    props: { data: { variant, size, disabled }, cssClass, onClick },
    template: `<button hvButton [data]="data" [class]="cssClass" (click)="onClick()">Harvest now</button>`,
  }),
};
export default meta;

type Story = StoryObj<ButtonStoryArgs>;

export const Primary: Story = {
  play: async ({ canvasElement }) => {
    const knop = within(canvasElement).getByRole('button', { name: 'Harvest now' });

    await expect(knop.tagName).toBe('BUTTON');
    await expect(knop.className).toContain('bg-primary');
  },
};

export const Secondary: Story = {
  args: { variant: 'secondary' },
  play: async ({ canvasElement }) => {
    const knop = within(canvasElement).getByRole('button', { name: 'Harvest now' });

    await expect(knop.className).toContain('bg-muted');
    await expect(knop.className).not.toContain('bg-primary');
  },
};

export const Ghost: Story = {
  args: { variant: 'ghost' },
  play: async ({ canvasElement }) => {
    const knop = within(canvasElement).getByRole('button', { name: 'Harvest now' });

    await expect(knop.className).toContain('bg-transparent');
    await expect(knop.className).not.toContain('bg-primary');
  },
};

/** The component only styles a native button, so the click reaches the handler untouched. */
export const ClickIsForwarded: Story = {
  play: async ({ args, canvasElement }) => {
    const knop = within(canvasElement).getByRole('button', { name: 'Harvest now' });

    await userEvent.click(knop);

    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

/** `disabled` sets the native attribute, so the browser swallows the click before it lands. */
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const knop = within(canvasElement).getByRole('button', { name: 'Harvest now' });

    await expect(knop).toBeDisabled();

    // userEvent refuses to click through `pointer-events: none`, so turn that guard off:
    // the point here is that the click still never reaches the handler.
    const user = userEvent.setup({ pointerEventsCheck: 0 });
    await user.click(knop);

    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <button hvButton [data]="{ size: 'sm' }">Small</button>
        <button hvButton [data]="{ size: 'md' }">Medium</button>
        <button hvButton [data]="{ size: 'lg' }">Large</button>
        <button hvButton [data]="{ size: 'xl' }">Extra large</button>
      </div>`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    for (const [naam, hoogte] of [
      ['Small', 'h-8'],
      ['Medium', 'h-10'],
      ['Large', 'h-12'],
      ['Extra large', 'h-14'],
    ]) {
      await expect(canvas.getByRole('button', { name: naam }).className).toContain(hoogte);
    }
  },
};

/**
 * The component only matches a native `button`. Something that navigates should stay
 * an anchor, so for that case take the classes straight from the recipe: same single
 * source of truth, no second component.
 */
export const LinkWearingTheButtonClasses: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { linkClass: buttonVariants({ variant: 'secondary' }) },
    template: `<a [class]="linkClass" href="#">A link, wearing the button's classes</a>`,
  }),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link');

    await expect(link.tagName).toBe('A');
    await expect(link.className).toContain('bg-muted');
  },
};

export const WithYourOwnClasses: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <button hvButton>Zoals bedoeld</button>
        <button hvButton class="rounded-none">Eigen radius</button>
        <button hvButton class="bg-amber-300 text-surface-foreground">Eigen kleur</button>
      </div>`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const radius = canvas.getByRole('button', { name: 'Eigen radius' });
    await expect(radius.className).toContain('rounded-none');
    await expect(radius.className).not.toContain('rounded-button');

    const kleur = canvas.getByRole('button', { name: 'Eigen kleur' });
    await expect(kleur.className).toContain('bg-amber-300');
    await expect(kleur.className).not.toContain('bg-primary');
  },
};
