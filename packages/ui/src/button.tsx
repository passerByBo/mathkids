import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center font-bold rounded-3xl transition disabled:opacity-50 disabled:pointer-events-none shadow-md',
  {
    variants: {
      variant: {
        primary: 'bg-pink-300 hover:bg-pink-400 text-white',
        soft: 'bg-yellow-100 hover:bg-yellow-200 text-yellow-900',
        ghost: 'bg-transparent hover:bg-black/5 text-gray-800'
      },
      size: {
        md: 'text-xl px-6 py-3',
        lg: 'text-2xl px-8 py-5',
        xl: 'text-4xl px-10 py-8'
      }
    },
    defaultVariants: { variant: 'primary', size: 'md' }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = 'Button';
