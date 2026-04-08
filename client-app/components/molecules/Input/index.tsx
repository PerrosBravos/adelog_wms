import React from 'react'
import { Control, Controller, RegisterOptions } from 'react-hook-form'
import { ErrorMessage } from '@hookform/error-message'

type TInputProps = React.ComponentPropsWithoutRef<'input'> & {
  name: string
  control?: Control<any>
  type?: 'text' | 'number' | 'date' | 'textArea' | 'email' | 'password'
  valueAs?: 'number' | 'date' | 'string'
  label?: string
  refComponent?: any
  rules?: RegisterOptions
  description?: string
}

const Input: React.FC<TInputProps> = ({
  control,
  valueAs = 'string',
  required = true,
  type = 'text',
  name,
  label = '',
  placeholder = '',
  value,
  refComponent,
  rules,
  description,
  ...props
}) => {
  function getTypeOfValue(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    switch (valueAs) {
      case 'number':
        return (event.target as HTMLInputElement).valueAsNumber
      case 'date':
        return (event.target as HTMLInputElement).valueAsDate
      default:
        return event.target.value
    }
  }

  // Merge rules with required prop if rules doesn't specify required
  const combinedRules = {
    required: required && !rules?.required ? true : rules?.required,
    ...rules
  }

  if (control) {
    return (
      <Controller
        name={name}
        control={control}
        rules={combinedRules}
        render={({ field: { ref, onChange, ...field }, formState: { errors } }) => (
          <div className='form-group'>
            {label && (
              <label className="form-label" htmlFor={name}>
                {label}
                {combinedRules.required && <span className="form-label__required">*</span>}
              </label>
            )}

            {type !== 'textArea' ? (
              <div className={`form-input-wrapper ${errors[name] ? 'form-input-wrapper--error' : ''}`}>
                <input
                  {...field}
                  {...props}
                  ref={refComponent || ref}
                  id={name}
                  type={type}
                  placeholder={placeholder}
                  className="form-input"
                  onChange={(e) => {
                    onChange(getTypeOfValue(e))
                    props.onChange && props.onChange(e)
                  }}
                  value={field.value ?? ''}
                />
                {description && (
                  <span className='form-helper' style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '4px', display: 'block' }}>
                    {description}
                  </span>
                )}
                <ErrorMessage
                  errors={errors}
                  name={name}
                  render={({ message }) => (
                    <span className='form-error'>{message || 'Este campo es obligatorio'}</span>
                  )}
                />
              </div>
            ) : (
              <div className={`form-input-wrapper ${errors[name] ? 'form-input-wrapper--error' : ''}`}>
                <textarea
                  {...field}
                  {...(props as any)}
                  ref={refComponent || ref}
                  id={name}
                  placeholder={placeholder}
                  className="form-textarea"
                  onChange={(e) => {
                    onChange(getTypeOfValue(e))
                    props.onChange && props.onChange(e as any)
                  }}
                  value={field.value ?? ''}
                />
                {description && (
                  <span className='form-helper' style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '4px', display: 'block' }}>
                    {description}
                  </span>
                )}
                <ErrorMessage
                  errors={errors}
                  name={name}
                  render={({ message }) => (
                    <span className='form-error'>{message || 'Este campo es obligatorio'}</span>
                  )}
                />
              </div>
            )}
          </div>
        )}
      />
    )
  }

  return (
    <div className='form-group'>
      {label && <label className="form-label">{label}</label>}
      <input
        type={type}
        className='form-input'
        value={value}
        ref={refComponent}
        placeholder={placeholder}
        onChange={props.onChange}
        {...props}
      />
      {description && (
        <span className='form-helper' style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '4px', display: 'block' }}>
          {description}
        </span>
      )}
    </div>
  )
}

export default Input
