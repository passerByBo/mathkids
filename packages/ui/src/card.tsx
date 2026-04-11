import * as React from 'react';
import { cn } from './lib/cn';

export const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('rounded-3xl bg-white shadow-lg p-6', className)}
      {...props}
    />
  )
);
Card.displayName = 'Card';

export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3 ref={ref} className={cn('text-2xl font-bold', className)} {...props} />
));
CardTitle.displayName = 'CardTitle';
