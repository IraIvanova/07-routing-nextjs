import css from './SearchBox.module.css';
import type { ChangeEvent } from 'react';

interface SearchBoxProps {
  onChange: (value: string) => void;
}

export default function SearchBox({ onChange }: SearchBoxProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <input
      className={css.input}
      type="text"
      name="searchQuery"
      autoComplete="off"
      onChange={handleChange}
      placeholder="Search..."
      autoFocus
    />
  );
}
