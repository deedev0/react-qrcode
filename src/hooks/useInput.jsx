import { useState } from 'react';

export function useInput() {
  const [value, setValue] = useState('');

  function handleValueChange({ target }) {
    setValue(target.value);
  }

  return [value, handleValueChange, setValue];
}
