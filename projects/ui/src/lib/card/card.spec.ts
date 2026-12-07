import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Card } from './card';

@Component({
  imports: [Card],
  template: `
    <hv-card [heading]="heading()" [class]="extra()">
      <span cardAside>aside</span>
      Hoofdtekst
      <button cardFooter>voet</button>
    </hv-card>
  `,
})
class Host {
  readonly heading = signal('Kop');
  readonly extra = signal('');
}

function setup(heading = 'Kop', extra = '') {
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.heading.set(heading);
  fixture.componentInstance.extra.set(extra);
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

  it('lets a consumer override the card radius on the article', () => {
    const article = setup('Kop', 'rounded-none').querySelector('article')!;
    const classes = article.className.split(/\s+/);
    expect(classes).toContain('rounded-none');
    expect(classes).not.toContain('rounded-card');
  });
});
