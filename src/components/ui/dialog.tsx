'use client';

// Adapted from the upstream shadcn/ui dialog built on Radix primitives.
import * as Primitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { ComponentProps } from 'react';

export const Dialog = Primitive.Root;
export const DialogTrigger = Primitive.Trigger;
export const DialogTitle = Primitive.Title;
export const DialogDescription = Primitive.Description;

export function DialogContent({ className = '', children, ...props }: ComponentProps<typeof Primitive.Content>) {
  return <Primitive.Portal>
    <Primitive.Overlay className="dialog-overlay" />
    <Primitive.Content {...props} className={'dialog-content ' + className} data-lenis-prevent>
      <Primitive.Close className="icon-button dialog-close" aria-label="Close preview"><X size={20} /></Primitive.Close>
      {children}
    </Primitive.Content>
  </Primitive.Portal>;
}

