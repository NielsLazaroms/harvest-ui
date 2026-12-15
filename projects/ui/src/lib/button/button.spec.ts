import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Button } from './button';
import type { ButtonTypes } from './buttonTypes';

@Component({
  imports: [Button],
  template: ` <button hvButton [data]="data()" [class]="extra()">Oogst</button> `,
})
class Host {
  readonly data = signal<Partial<ButtonTypes>>({});
  readonly extra = signal('');
}

function setup(data: Partial<ButtonTypes> = {}, extra = '') {
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.data.set(data);
  fixture.componentInstance.extra.set(extra);
  fixture.detectChanges();
  return {
    fixture,
    button: fixture.nativeElement.querySelector('button') as HTMLButtonElement,
  };
}

describe('Button', () => {
  it('defaults to the primary variant at medium size', () => {
    const { button } = setup();
    expect(button.className).toContain('bg-primary');
    expect(button.className).toContain('h-10');
  });

  it('applies the requested variant and size', () => {
    const { button } = setup({ variant: 'ghost', size: 'lg' });
    expect(button.className).toContain('bg-transparent');
    expect(button.className).toContain('h-12');
    expect(button.className).not.toContain('bg-primary');
  });

  describe('when disabled', () => {
    it('sets the native disabled attribute, which is all a button needs', () => {
      const { button } = setup({ disabled: true });
      expect(button.hasAttribute('disabled')).toBe(true);
      expect(button.className).toContain('opacity-50');
    });

    it('adds no aria-disabled or tabindex, because disabled already says it', () => {
      const { button } = setup({ disabled: true });
      expect(button.getAttribute('aria-disabled')).toBeNull();
      expect(button.getAttribute('tabindex')).toBeNull();
    });

    it('sets nothing when enabled', () => {
      const { button } = setup({ disabled: false });
      expect(button.hasAttribute('disabled')).toBe(false);
    });
  });

  describe('class overrides', () => {
    it('drops the class a consumer utility conflicts with', () => {
      const { button } = setup({}, 'bg-amber-300');
      expect(button.className).toContain('bg-amber-300');
      expect(button.className).not.toContain('bg-primary');
    });

    it('resolves the named radius scale, which tailwind-merge cannot infer', () => {
      const { button } = setup({}, 'rounded-none');
      expect(button.className).toContain('rounded-none');
      expect(button.className).not.toContain('rounded-button');
    });

    it('keeps a class that conflicts with nothing, and the variant with it', () => {
      const { button } = setup({ size: 'lg' }, 'mt-4');
      expect(button.className).toContain('mt-4');
      expect(button.className).toContain('h-12');
      expect(button.className).toContain('bg-primary');
    });
  });
});
