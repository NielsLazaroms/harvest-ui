import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Skeleton } from './skeleton';
import type { SkeletonShape } from './skeletonTypes';

@Component({
  imports: [Skeleton],
  template: `<hv-skeleton [shape]="shape()" [class]="extra()" />`,
})
class Host {
  readonly shape = signal<SkeletonShape>('line');
  readonly extra = signal('');
}

function setup(shape: SkeletonShape = 'line', extra = '') {
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.shape.set(shape);
  fixture.componentInstance.extra.set(extra);
  fixture.detectChanges();
  return fixture.nativeElement.querySelector('hv-skeleton') as HTMLElement;
}

describe('Skeleton', () => {
  it('defaults to a pulsing line', () => {
    const el = setup();
    expect(el.className).toContain('animate-pulse');
    expect(el.className).toContain('h-4');
  });

  it('stays out of the accessibility tree', () => {
    expect(setup().getAttribute('aria-hidden')).toBe('true');
  });

  it('takes the card radius as a block and the full radius as a circle', () => {
    expect(setup('block').className).toContain('rounded-card');
    expect(setup('circle').className).toContain('rounded-button');
  });

  it('lets a consumer override a conflicting size', () => {
    const classes = setup('line', 'h-8').className.split(/\s+/);
    expect(classes).toContain('h-8');
    expect(classes).not.toContain('h-4');
  });
});
