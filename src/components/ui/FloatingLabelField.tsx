'use client';

import { useState, type InputHTMLAttributes, type TextareaHTMLAttributes, type ReactNode } from 'react';

type BaseProps = {
  id: string;
  label: string;
  required?: boolean;
};

type InputProps = BaseProps & {
  as?: 'input';
  inputProps?: InputHTMLAttributes<HTMLInputElement>;
};

type SelectProps = BaseProps & {
  as: 'select';
  children: ReactNode;
  selectProps?: React.SelectHTMLAttributes<HTMLSelectElement>;
};

type TextareaProps = BaseProps & {
  as: 'textarea';
  textareaProps?: TextareaHTMLAttributes<HTMLTextAreaElement>;
};

type FloatingLabelFieldProps = InputProps | SelectProps | TextareaProps;

export default function FloatingLabelField(props: FloatingLabelFieldProps) {
  const [focused, setFocused] = useState(false);

  const isActive = focused;

  const wrapperClass = 'floating-field relative';

  if (props.as === 'select') {
    const { id, label, required, children, selectProps } = props;
    return (
      <div className={wrapperClass}>
        <select
          id={id}
          required={required}
          className="floating-input peer"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...selectProps}
        >
          {children}
        </select>
        <label htmlFor={id} className={`floating-label ${isActive ? 'floating-label-active' : ''}`}>
          {label}{required ? ' *' : ''}
        </label>
      </div>
    );
  }

  if (props.as === 'textarea') {
    const { id, label, required, textareaProps } = props;
    return (
      <div className={wrapperClass}>
        <textarea
          id={id}
          required={required}
          className="floating-input peer min-h-[140px] resize-none"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder=" "
          {...textareaProps}
        />
        <label htmlFor={id} className={`floating-label ${isActive ? 'floating-label-active' : ''}`}>
          {label}{required ? ' *' : ''}
        </label>
      </div>
    );
  }

  const { id, label, required, inputProps } = props;
  return (
    <div className={wrapperClass}>
      <input
        id={id}
        required={required}
        className="floating-input peer"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder=" "
        {...inputProps}
      />
      <label htmlFor={id} className={`floating-label ${isActive ? 'floating-label-active' : ''}`}>
        {label}{required ? ' *' : ''}
      </label>
    </div>
  );
}
