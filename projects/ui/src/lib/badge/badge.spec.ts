import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Badge } from './badge';
import type { BadgeTypes } from './badgeTypes';

@Component({
  imports: [Badge],
  template: `<span hvBadge [data]="data()" [class]="extra()">In season</span>`,
})
class Host {
  readonly data = signal<Partial<BadgeTypes>>({});
  readonly extra = signal('');
}

function setup(data: Partial<BadgeTypes> = {}, extra = '') {
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.data.set(data);
  fixture.componentInstance.extra.set(extra);
  fixture.detectChanges();
  return fixture.nativeElement.querySelector('span') as HTMLSpanElement;
}

describe('Badge', () => {
  it('defaults to the accent tone on a native span', () => {
    const el = setup();
    expect(el.tagName).toBe('SPAN');
    expect(el.className).toContain('bg-accent');
    expect(el.textContent?.trim()).toBe('In season');
  });

  it('applies the neutral tone', () => {
    const el = setup({ tone: 'neutral' });
    expect(el.className).toContain('bg-muted');
    expect(el.className).not.toContain('bg-accent');
  });

  it('lets a consumer override the tone', () => {
    const el = setup({ tone: 'neutral' }, 'bg-amber-300');
    expect(el.className).toContain('bg-amber-300');
    expect(el.className).not.toContain('bg-muted');
  });
});
