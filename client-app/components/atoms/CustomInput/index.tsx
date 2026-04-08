import React, { InputHTMLAttributes, forwardRef } from 'react'

interface CustomInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    label?: string
    error?: string
    isRequired?: boolean
    onChange?: (value: string) => void
}

export const CustomInput = forwardRef<HTMLInputElement, CustomInputProps>(
    ({ label, error, isRequired, className = '', onChange, ...props }, ref) => {
        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            if (onChange) {
                onChange(e.target.value)
            }
        }

        return (
            <div className="custom-input-group">
                {label && (
                    <label className="custom-input-label">
                        {label}
                        {isRequired && <span className="custom-input-required"> *</span>}
                    </label>
                )}
                <input
                    ref={ref}
                    className={`custom-input ${error ? 'custom-input--error' : ''} ${className}`}
                    onChange={handleChange}
                    {...props}
                />
                {error && <span className="custom-input-error">{error}</span>}
            </div>
        )
    }
)

CustomInput.displayName = 'CustomInput'
