import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Avatar } from './avatar';
import type { AvatarShape } from './avatarTypes';

@Component({
  imports: [Avatar],
  template: `<hv-avatar [src]="src()" [name]="name()" [shape]="shape()" [class]="extra()" />`,
})
class Host {
  readonly src = signal('');
  readonly name = signal('Niels Lazaroms');
  readonly shape = signal<AvatarShape>('circle');
  readonly extra = signal('');
}

function setup(src = '', name = 'Niels Lazaroms', shape: AvatarShape = 'circle', extra = '') {
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.src.set(src);
  fixture.componentInstance.name.set(name);
  fixture.componentInstance.shape.set(shape);
  fixture.componentInstance.extra.set(extra);
  fixture.detectChanges();
  return {
    fixture,
    avatar: fixture.nativeElement.querySelector('hv-avatar') as HTMLElement,
  };
}

describe('Avatar', () => {
  it('shows the initials of the first and last word', () => {
    const { avatar } = setup('', 'Niels Lazaroms');
    expect(avatar.textContent?.trim()).toBe('NL');
    expect(avatar.querySelector('img')).toBeNull();
  });

  it('takes one letter from a single name', () => {
    const { avatar } = setup('', 'Harvest');
    expect(avatar.textContent?.trim()).toBe('H');
  });

  it('labels itself for assistive technology when there is no picture', () => {
    const { avatar } = setup('', 'Niels Lazaroms');
    expect(avatar.getAttribute('role')).toBe('img');
    expect(avatar.getAttribute('aria-label')).toBe('Niels Lazaroms');
  });

  it('shows the picture when there is one, and leaves the labelling to the img', () => {
    const { avatar } = setup('portrait.jpg', 'Niels Lazaroms');
    const img = avatar.querySelector('img')!;
    expect(img.getAttribute('src')).toBe('portrait.jpg');
    expect(img.getAttribute('alt')).toBe('Niels Lazaroms');
    expect(avatar.getAttribute('role')).toBeNull();
  });

  it('falls back to the initials when the picture fails to load', () => {
    const { fixture, avatar } = setup('broken.jpg', 'Niels Lazaroms');
    avatar.querySelector('img')!.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(avatar.querySelector('img')).toBeNull();
    expect(avatar.textContent?.trim()).toBe('NL');
  });

  it('tries again when the src changes after a failure', () => {
    const { fixture, avatar } = setup('broken.jpg', 'Niels Lazaroms');
    avatar.querySelector('img')!.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(avatar.querySelector('img')).toBeNull();

    fixture.componentInstance.src.set('portrait.jpg');
    fixture.detectChanges();

    expect(avatar.querySelector('img')?.getAttribute('src')).toBe('portrait.jpg');
  });

  it('claims no role when it has nothing to announce', () => {
    const { avatar } = setup('', '');
    expect(avatar.getAttribute('role')).toBeNull();
    expect(avatar.getAttribute('aria-label')).toBeNull();
  });

  it('carries the circle radius by default and the card radius when square', () => {
    expect(setup().avatar.className).toContain('rounded-button');

    const square = setup('', 'Niels Lazaroms', 'square').avatar;
    expect(square.className).toContain('rounded-card');
    expect(square.className).not.toContain('rounded-button');
  });

  it('lets a consumer override the radius', () => {
    const { avatar } = setup('', 'Niels Lazaroms', 'circle', 'rounded-none');
    const classes = avatar.className.split(/\s+/);
    expect(classes).toContain('rounded-none');
    expect(classes).not.toContain('rounded-button');
  });
});
