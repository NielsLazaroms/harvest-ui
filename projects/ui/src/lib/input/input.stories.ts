import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FormField, form } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { Button } from '../button';
import { Input } from './input';

const meta: Meta<Input> = {
  title: 'Harvest/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: { type: { control: 'inline-radio', options: ['text', 'email', 'password'] } },
  args: {
    label: 'Email address',
    placeholder: 'you@harvest.example',
    hint: 'We only use this for the weekly crop letter.',
    type: 'email',
    disabled: false,
    value: '',
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="max-w-xs">
        <hv-input
          [label]="label"
          [placeholder]="placeholder"
          [hint]="hint"
          [type]="type"
          [disabled]="disabled"
          [value]="value" />
      </div>`,
  }),
};
export default meta;

type Story = StoryObj<Input>;

export const Default: Story = {};

export const Prefilled: Story = { args: { value: 'grower@harvest.example' } };

export const Disabled: Story = { args: { disabled: true } };

export const ReactiveForm: Story = {
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule, Button] })],
  render: () => {
    const control = new FormControl('vooraf ingevuld');
    return {
      props: {
        control,
        toggle: () => (control.disabled ? control.enable() : control.disable()),
      },
      template: `
        <div class="flex max-w-xs flex-col gap-3">
          <hv-input label="E-mail" hint="Gebonden met formControl." [formControl]="control" />
          <p class="font-sans text-sm text-muted-foreground">
            waarde: <strong>{{ control.value }}</strong><br />
            touched: <strong>{{ control.touched }}</strong><br />
            disabled: <strong>{{ control.disabled }}</strong>
          </p>
          <button hvButton [data]="{ size: 'sm', variant: 'secondary' }" (click)="toggle()">
            Disable omschakelen
          </button>
        </div>`,
    };
  },
};

@Component({
  selector: 'hv-signal-form-demo',
  imports: [Input, FormField],
  template: `
    <div class="flex max-w-xs flex-col gap-3">
      <hv-input label="E-mail" hint="Gebonden met de Field directive." [formField]="f.email" />
      <p class="font-sans text-sm text-muted-foreground">
        model: <strong>{{ model().email }}</strong>
      </p>
    </div>
  `,
})
class SignalFormDemo {
  protected readonly model = signal({ email: '' });
  protected readonly f = form(this.model);
}

export const SignalForm: Story = {
  render: () => ({
    moduleMetadata: { imports: [SignalFormDemo] },
    template: `<hv-signal-form-demo />`,
  }),
};
