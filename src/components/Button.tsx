import type { ReactNode } from 'react';

type Props = { label: string; onClick?: () => void; children?: ReactNode };

export function Button({ label, onClick }: Props) {
  return <button type="button" className="btn" onClick={onClick}>{label}</button>;
}
