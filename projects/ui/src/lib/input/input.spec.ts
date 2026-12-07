import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FormField, form } from '@angular/forms/signals';
import { Input } from './input';

@Component({
  imports: [Input],
  template: `
    <hv-input
      label="E-mail"
      hint="tip"
      [(value)]="value"
      [required]="required()"
      [readonly]="readonly()"
      [name]="name()"
    />
  `,
})
class PlainHost {
  readonly value = signal('');
  readonly required = signal(false);
  readonly readonly = signal(false);
  readonly name = signal('');
}

@Component({
  imports: [Input, ReactiveFormsModule],
  template: `<hv-input label="E-mail" [formControl]="control" />`,
})
class ReactiveHost {
  readonly control = new FormControl('vooraf');
}

@Component({
  imports: [Input, FormField],
  template: `<hv-input label="E-mail" [formField]="f.email" />`,
})
class SignalHost {
  readonly model = signal({ email: '' });
  readonly f = form(this.model);
}

function type(el: HTMLElement, text: string) {
  const field = el.querySelector('input') as HTMLInputElement;
  field.value = text;
  field.dispatchEvent(new Event('input'));
  return field;
}

describe('Input', () => {
  describe('on its own', () => {
    it('renders the label and hint', () => {
      const fixture = TestBed.createComponent(PlainHost);
      fixture.detectChanges();
      const el = fixture.nativeElement as HTMLElement;
      expect(el.textContent).toContain('E-mail');
      expect(el.textContent).toContain('tip');
    });

    it('binds both ways through value', () => {
      const fixture = TestBed.createComponent(PlainHost);
      fixture.detectChanges();

      type(fixture.nativeElement, 'getypt');
      expect(fixture.componentInstance.value()).toBe('getypt');

      fixture.componentInstance.value.set('van buiten');
      fixture.detectChanges();
      expect((fixture.nativeElement.querySelector('input') as HTMLInputElement).value).toBe(
        'van buiten',
      );
    });

    it('passes required, readonly and name to the native input', () => {
      const fixture = TestBed.createComponent(PlainHost);
      fixture.componentInstance.required.set(true);
      fixture.componentInstance.readonly.set(true);
      fixture.componentInstance.name.set('email');
      fixture.detectChanges();

      const field = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      expect(field.required).toBe(true);
      expect(field.readOnly).toBe(true);
      expect(field.getAttribute('name')).toBe('email');
      expect(fixture.nativeElement.textContent).toContain('*');
    });

    it('leaves the name attribute off when it is empty', () => {
      const fixture = TestBed.createComponent(PlainHost);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('input').hasAttribute('name')).toBe(false);
    });
  });

  describe('with reactive forms', () => {
    it('writes the control value into the field', () => {
      const fixture = TestBed.createComponent(ReactiveHost);
      fixture.detectChanges();
      expect((fixture.nativeElement.querySelector('input') as HTMLInputElement).value).toBe(
        'vooraf',
      );
    });

    it('reports typing back to the control', () => {
      const fixture = TestBed.createComponent(ReactiveHost);
      fixture.detectChanges();
      type(fixture.nativeElement, 'getypt@harvest.nl');
      expect(fixture.componentInstance.control.value).toBe('getypt@harvest.nl');
    });

    it('marks the control touched on blur', () => {
      const fixture = TestBed.createComponent(ReactiveHost);
      fixture.detectChanges();
      expect(fixture.componentInstance.control.touched).toBe(false);

      (fixture.nativeElement.querySelector('input') as HTMLInputElement).dispatchEvent(
        new Event('blur'),
      );
      expect(fixture.componentInstance.control.touched).toBe(true);
    });

    it('disables the field when the control is disabled', () => {
      const fixture = TestBed.createComponent(ReactiveHost);
      fixture.detectChanges();

      fixture.componentInstance.control.disable();
      fixture.detectChanges();
      expect((fixture.nativeElement.querySelector('input') as HTMLInputElement).disabled).toBe(
        true,
      );

      fixture.componentInstance.control.enable();
      fixture.detectChanges();
      expect((fixture.nativeElement.querySelector('input') as HTMLInputElement).disabled).toBe(
        false,
      );
    });
  });

  describe('with signal forms', () => {
    it('keeps the model in step through the FormValueControl contract', () => {
      const fixture = TestBed.createComponent(SignalHost);
      fixture.detectChanges();

      type(fixture.nativeElement, 'signaal@harvest.nl');
      fixture.detectChanges();
      expect(fixture.componentInstance.model().email).toBe('signaal@harvest.nl');
    });
  });
});
