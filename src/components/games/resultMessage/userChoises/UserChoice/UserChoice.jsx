import React from 'react';

export function UserChoice({ data, setUserChoice }) {
  return (
    <div>
      {
        data && data.map(({ name, key }) => (
          <button key={key} onClick={() => setUserChoice(key)}>{name}</button>
        ))
      }
    </div>
  );
}
