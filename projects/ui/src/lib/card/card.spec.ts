import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Card } from './card';

@Component({
  imports: [Card],
  template: `
    <hv-card [heading]="heading()">
      <span cardAside>aside</span>
      Hoofdtekst
      <button cardFooter>voet</button>
    </hv-card>
  `,
})
class Host {
  readonly heading = signal('Kop');
}

function setup(heading = 'Kop') {
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.heading.set(heading);
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

describe('Card', () => {
  it('shows the heading and the aside beside it', () => {
    const el = setup();
    expect(el.querySelector('h3')?.textContent?.trim()).toBe('Kop');
    expect(el.querySelector('header span[cardAside]')?.textContent).toBe('aside');
  });

  it('drops the whole header row when there is no heading', () => {
    const el = setup('');
    expect(el.querySelector('header')).toBeNull();
    expect(el.querySelector('h3')).toBeNull();
  });

  it('projects body text and the footer slot', () => {
    const el = setup();
    expect(el.textContent).toContain('Hoofdtekst');
    expect(el.querySelector('footer button[cardFooter]')?.textContent).toBe('voet');
  });
});
