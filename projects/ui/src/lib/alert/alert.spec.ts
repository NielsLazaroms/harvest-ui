import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import * as publicApi from '../../public-api';
import { Alert } from './alert';
import type { AlertTone } from './alertTypes';

@Component({
  imports: [Alert],
  template: `
    <hv-alert [tone]="tone()" [heading]="heading()" [class]="extra()">
      Je wijzigingen zijn nog niet opgeslagen.
      <button alertAction>Nu opslaan</button>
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

@Component({
  imports: [Alert],
  template: `
    <hv-alert [tone]="tone()" [duration]="duration()" (dismissed)="onDismissed()">
      Opgeslagen.
    </hv-alert>
  `,
})
class TimedHost {
  readonly tone = signal<AlertTone>('info');
  readonly duration = signal(0);
  readonly dismissed: true[] = [];
  onDismissed() {
    this.dismissed.push(true);
  }
}

function setupWithDuration(duration: number, tone: AlertTone = 'info') {
  const fixture = TestBed.createComponent(TimedHost);
  fixture.componentInstance.tone.set(tone);
  fixture.componentInstance.duration.set(duration);
  fixture.detectChanges();
  return {
    fixture,
    alert: fixture.nativeElement.querySelector('hv-alert') as HTMLElement,
    dismissed: fixture.componentInstance.dismissed,
  };
}

describe('Alert', () => {
  it('announces itself to assistive technology', () => {
    const { alert } = setup();
    expect(alert.getAttribute('role')).toBe('alert');
  });

  it('defaults to the info tone', () => {
    const { alert } = setup();
    expect(alert.className).toContain('bg-info/10');
    expect(alert.className).toContain('border-info/30');
  });

  it.each([
    ['success', 'bg-success/10'],
    ['warning', 'bg-warning/10'],
    ['danger', 'bg-danger/10'],
  ] as const)('carries the %s tone', (tone, expected) => {
    const { alert } = setup(tone);
    expect(alert.className).toContain(expected);
    expect(alert.className).not.toContain('bg-info/10');
  });

  it('carries no accent border down one side', () => {
    const { alert } = setup('danger');
    expect(alert.className).not.toContain('border-l');
  });

  it.each([
    ['info', 'text-info'],
    ['success', 'text-success'],
    ['warning', 'text-warning'],
    ['danger', 'text-danger'],
  ] as const)('marks the %s tone with an icon, hidden from screen readers', (tone, expected) => {
    const { alert } = setup(tone);
    const icon = alert.querySelector('[data-testid="alert-icon"]') as HTMLElement;
    expect(icon).not.toBeNull();
    expect(icon.getAttribute('aria-hidden')).toBe('true');
    expect(icon.className).toContain(expected);
    expect(icon.querySelector('svg')).not.toBeNull();
  });

  it('shows the heading', () => {
    const { alert } = setup('info', 'Let op');
    expect(alert.textContent).toContain('Let op');
  });

  it('renders no heading element when the heading is empty', () => {
    const { alert } = setup('info', '');
    expect(alert.querySelector('h2, h3, strong')).toBeNull();
    expect(alert.textContent).toContain('Je wijzigingen zijn nog niet opgeslagen.');
  });

  it('projects the message and the action slot', () => {
    const { alert } = setup();
    expect(alert.textContent).toContain('Je wijzigingen zijn nog niet opgeslagen.');
    expect(alert.querySelector('button[alertAction]')?.textContent).toBe('Nu opslaan');
  });

  it('lets a consumer override a conflicting class', () => {
    const { alert } = setup('danger', 'Let op', 'bg-info/10');
    expect(alert.className).toContain('bg-info/10');
    expect(alert.className).not.toContain('bg-danger/10');
  });

  it('is exported from the public API', () => {
    expect(publicApi).toHaveProperty('Alert');
  });

  describe('the countdown', () => {
    function bar(alert: HTMLElement) {
      return alert.querySelector('[data-testid="alert-countdown"]') as HTMLElement | null;
    }

    it('shows no bar when there is no duration', () => {
      const { alert } = setup();
      expect(bar(alert)).toBeNull();
    });

    it('shows a bar in the tone colour, running for the duration', () => {
      const { fixture, alert } = setupWithDuration(4000, 'danger');
      const el = bar(alert)!;
      expect(el).not.toBeNull();
      expect(el.className).toContain('bg-danger');
      expect((el.parentElement as HTMLElement).className).toContain('bg-danger/20');
      expect(el.style.animationDuration).toBe('4000ms');
      expect(el.style.animationPlayState).toBe('running');
      fixture.destroy();
    });

    it('pauses while the pointer is over the alert', () => {
      const { fixture, alert } = setupWithDuration(4000);
      alert.dispatchEvent(new MouseEvent('mouseenter'));
      fixture.detectChanges();
      expect(bar(alert)!.style.animationPlayState).toBe('paused');

      alert.dispatchEvent(new MouseEvent('mouseleave'));
      fixture.detectChanges();
      expect(bar(alert)!.style.animationPlayState).toBe('running');
      fixture.destroy();
    });

    it('hides itself and emits once when the bar finishes', () => {
      const { fixture, alert, dismissed } = setupWithDuration(4000);
      bar(alert)!.dispatchEvent(new Event('animationend'));
      fixture.detectChanges();

      const classes = alert.className.split(/\s+/);
      expect(dismissed).toHaveLength(1);
      expect(classes).toContain('hidden');
      expect(classes).not.toContain('flex');
      fixture.destroy();
    });
  });
});
