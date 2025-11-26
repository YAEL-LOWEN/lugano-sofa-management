import React from 'react';
import { InputText } from 'primereact/inputtext';

function InputWithCurrency({ value, onChange, id, label }) {
  const handleChange = (e) => {
    const newValue = e.target.value.replace(/\$/g, ''); // Remove any existing dollar signs
    onChange({ target: { value: newValue } });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '10px' }}>
      <label htmlFor={id} style={{ marginBottom: '5px' }}>{label}</label>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span style={{ marginRight: '5px' }}>$</span>
        <InputText
          id={id}
          value={value}
          onChange={handleChange}
          min="0"
          step="0.01"
          style={{ flex: 1 }}
        />
      </div>
    </div>
  );
}

export default InputWithCurrency;