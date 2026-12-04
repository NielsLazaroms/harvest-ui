import type { ButtonVariants } from './buttonVariants';

export type ButtonTypes = {
  size: ButtonVariants['size'];
  variant: ButtonVariants['variant'];
  disabled?: ButtonVariants['disabled'];
};
