import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import * as publicApi from '../../public-api';
import { Alert } from './alert';
import type { AlertTone } from './alertTypes';

@Component({
  imports: [Alert],
  template: `
    <hv-alert [tone]="tone()" [heading]="heading()" [class]="extra()">
      De oogst is binnen.
      <button alertAction>Ongedaan maken</button>
    </hv-alert>
  `,
})
class Host {
  readonly tone = signal<AlertTone>('info');
  readonly heading = signal('Let op');
  readonly extra = signal('');
}

function setup(tone: AlertTone = 'info', heading = 'Let op', extra = '') {
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.tone.set(tone);
  fixture.componentInstance.heading.set(heading);
  fixture.componentInstance.extra.set(extra);
  fixture.detectChanges();
  return {
    fixture,
    alert: fixture.nativeElement.querySelector('hv-alert') as HTMLElement,
  };
}

describe('Alert', () => {
  it('announces itself to assistive technology', () => {
    const { alert } = setup();
    expect(alert.getAttribute('role')).toBe('alert');
  });

  it('defaults to the info tone', () => {
    const { alert } = setup();
    expect(alert.className).toContain('border-l-info');
  });

  it.each([
    ['success', 'border-l-success'],
    ['warning', 'border-l-warning'],
    ['danger', 'border-l-danger'],
  ] as const)('carries the %s tone', (tone, expected) => {
    const { alert } = setup(tone);
    expect(alert.className).toContain(expected);
    expect(alert.className).not.toContain('border-l-info');
  });

  it('shows the heading', () => {
    const { alert } = setup('info', 'Let op');
    expect(alert.textContent).toContain('Let op');
  });

  it('renders no heading element when the heading is empty', () => {
    const { alert } = setup('info', '');
    expect(alert.querySelector('h2, h3, strong')).toBeNull();
    expect(alert.textContent).toContain('De oogst is binnen.');
  });

  it('projects the message and the action slot', () => {
    const { alert } = setup();
    expect(alert.textContent).toContain('De oogst is binnen.');
    expect(alert.querySelector('button[alertAction]')?.textContent).toBe('Ongedaan maken');
  });

  it('lets a consumer override a conflicting class', () => {
    const { alert } = setup('danger', 'Let op', 'border-l-info');
    expect(alert.className).toContain('border-l-info');
    expect(alert.className).not.toContain('border-l-danger');
  });

  it('is exported from the public API', () => {
    expect(publicApi).toHaveProperty('Alert');
  });
});
