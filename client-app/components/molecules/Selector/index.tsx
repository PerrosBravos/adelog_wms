import { ErrorMessage } from '@hookform/error-message'
import React from 'react'
import { Control, Controller } from 'react-hook-form'

type TSelectorProps = {
  name: string
  control?: Control<any>
  onChange?: (value: any) => void
  placeholder?: string
  options: {
    value: any
    label: string
  }[]
  label?: string
  required?: boolean
  width?: string
  fontSize?: string
}

const Selector: React.FC<TSelectorProps> = ({ onChange = () => { }, control, options, name, label, required, placeholder, width = 'w-full', fontSize = 'text-base' }) => {
  if (control) {
    return (
      <Controller
        name={name}
        control={control}
        rules={{ required }}
        render={({ field, formState: { errors } }) => (
          <div className={`form-group ${width}`}>
            <label className="form-label">
              {label && <span>{label}</span>}
              <select
                {...field}
                defaultValue={''}
                className={`form-select ${errors[name] ? 'form-input-wrapper--error' : ''}`}
              >
                {placeholder && <option value={''} disabled>{placeholder}</option>}
                {options.map((option, idx) => (
                  <option key={idx} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
            <ErrorMessage errors={errors} name={name} render={({ message }) =>
              <span className='form-error'>{message ? name : 'Este campo es obligatorio'}</span>}
            />
          </div>)
        }
      />
    )
  }
  return (
    <div className={`form-group ${width}`}>
      <label htmlFor="rowsPagination" className="form-label">
        {label && <span>{label}</span>}
        <select
          id="rowsPagination"
          onChange={(event: React.ChangeEvent<HTMLSelectElement>) => onChange(event.target.value)}
          className="form-select"
        >
          {label && <option value={''} disabled>{label}</option>}
          {options.map((option, idx) => (
            <option key={idx} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default Selector
