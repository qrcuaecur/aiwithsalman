import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  /** Adds a border and lift on hover. Use only for cards that contain actions. */
  hover?: boolean;
  as?: 'div' | 'article' | 'li' | 'aside';
}

export function Card({ children, className, hover = false, as: Tag = 'div' }: CardProps) {
  return (
    <Tag className={cn(hover ? 'card-surface-hover' : 'card-surface', className)}>
      {children}
    </Tag>
  );
}
