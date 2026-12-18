import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Slider } from './slider';
import type { SliderSize } from './sliderTypes';

@Component({
  imports: [Slider],
  template: `<button
    hvSlider
    [(checked)]="checked"
    [size]="size()"
    [disabled]="disabled()"
    [class]="extra()"
  >
    Donker
  </button>`,
})
class Host {
  readonly checked = signal(false);
  readonly size = signal<SliderSize>('md');
  readonly disabled = signal(false);
  readonly extra = signal('');
}

@Component({
  imports: [Slider],
  template: `<button hvSlider [(checked)]="checked">
    <i sliderOff>zon</i>
    <i sliderOn>maan</i>
    Donker
  </button>`,
})
class IconHost {
  readonly checked = signal(false);
}

function setup(
  options: Partial<{ checked: boolean; size: SliderSize; disabled: boolean; extra: string }> = {},
) {
  const fixture = TestBed.createComponent(Host);
  const host = fixture.componentInstance;
  host.checked.set(options.checked ?? false);
  host.size.set(options.size ?? 'md');
  host.disabled.set(options.disabled ?? false);
  host.extra.set(options.extra ?? '');
  fixture.detectChanges();
  return {
    fixture,
    host,
    button: fixture.nativeElement.querySelector('button') as HTMLButtonElement,
  };
}

describe('Slider', () => {
  it('is a switch that starts off', () => {
    const { button } = setup();
    expect(button.getAttribute('role')).toBe('switch');
    expect(button.getAttribute('aria-checked')).toBe('false');
    expect(button.getAttribute('type')).toBe('button');
    expect(button.textContent?.trim()).toBe('Donker');
  });

  it('turns on when clicked and writes back to the binding', () => {
    const { fixture, host, button } = setup();
    button.click();
    fixture.detectChanges();
    expect(host.checked()).toBe(true);
    expect(button.getAttribute('aria-checked')).toBe('true');
  });

  it('follows the binding when the consumer sets it', () => {
    const { fixture, host, button } = setup();
    host.checked.set(true);
    fixture.detectChanges();
    expect(button.getAttribute('aria-checked')).toBe('true');
    expect(button.querySelector('span span')?.className).toContain('translate-x-4.5');
  });

  it('moves the knob further on the large size', () => {
    const { button } = setup({ checked: true, size: 'lg' });
    expect(button.querySelector('span span')?.className).toContain('translate-x-5.5');
  });

  it('does nothing while disabled', () => {
    const { fixture, host, button } = setup({ disabled: true });
    expect(button.hasAttribute('disabled')).toBe(true);
    button.click();
    fixture.detectChanges();
    expect(host.checked()).toBe(false);
  });

  it('swaps the marked content inside the knob', () => {
    const fixture = TestBed.createComponent(IconHost);
    fixture.detectChanges();
    const knob = fixture.nativeElement.querySelector('span span') as HTMLElement;
    expect(knob.textContent?.trim()).toBe('zon');

    fixture.componentInstance.checked.set(true);
    fixture.detectChanges();
    expect(knob.textContent?.trim()).toBe('maan');
  });

  it('lets a consumer override a class', () => {
    const { button } = setup({ extra: 'gap-6' });
    expect(button.className).toContain('gap-6');
    expect(button.className).not.toContain('gap-2');
  });
});
