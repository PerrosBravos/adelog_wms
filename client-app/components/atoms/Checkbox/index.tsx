import React from 'react'
import { Control, Controller } from 'react-hook-form'
import { ErrorMessage } from '@hookform/error-message'
import { Checkbox as CheckboxNextUi, CheckboxProps } from '@heroui/react'

type TInputProps = CheckboxProps & {
  name: string
  control: Control<any>
  text: string
  props?: CheckboxProps
  required?: boolean
}

const Checkbox: React.FC<TInputProps> = ({ control, name, required, text, ...props }) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={{ required }}
      render={({ field, formState: { errors } }) => (
        <div>
          <CheckboxNextUi {...field} {...props} isSelected={field.value}>{text}</CheckboxNextUi>
          <ErrorMessage errors={errors} name={name} render={({ message }) =>
            <p className='text-red-500 text-sm font-semibold ml-2'>{message ? name : 'Este campo es obligatorio'}</p>}
          />
        </div>)
      }
    />
  )
}

export default Checkbox
