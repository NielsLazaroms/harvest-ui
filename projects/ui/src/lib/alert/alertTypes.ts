/**
 * Given to you, so the spec and the story compile before you start.
 *
 * Button derives its unions from its `tv()` call instead
 * (`VariantProps<typeof buttonVariants>`). Doing the same here is a
 * stretch goal; it is not needed to make the tests pass.
 */
export type AlertTone = 'info' | 'success' | 'warning' | 'danger';

export type AlertTypes = {
  /** Which semantic colour the alert carries. */
  tone: AlertTone;
  /** Optional title above the message. Empty means no title. */
  heading: string;
};
