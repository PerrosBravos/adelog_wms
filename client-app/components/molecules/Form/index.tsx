import React, { InputHTMLAttributes, forwardRef, ReactNode } from 'react'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    label?: string
    error?: string
    isRequired?: boolean
    helperText?: string
    leftIcon?: ReactNode
    rightIcon?: ReactNode
    onChange?: (value: string) => void
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, isRequired, helperText, leftIcon, rightIcon, className = '', onChange, ...props }, ref) => {
        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            if (onChange) {
                onChange(e.target.value)
            }
        }

        return (
            <div className="form-group">
                {label && (
                    <label className="form-label">
                        {label}
                        {isRequired && <span className="form-label__required">*</span>}
                    </label>
                )}
                <div className={`form-input-wrapper ${error ? 'form-input-wrapper--error' : ''}`}>
                    {leftIcon && <span className="form-input__icon form-input__icon--left">{leftIcon}</span>}
                    <input
                        ref={ref}
                        className={`form-input ${leftIcon ? 'form-input--with-left-icon' : ''} ${rightIcon ? 'form-input--with-right-icon' : ''} ${className}`}
                        onChange={handleChange}
                        {...props}
                    />
                    {rightIcon && <span className="form-input__icon form-input__icon--right">{rightIcon}</span>}
                </div>
                {error && <span className="form-error">{error}</span>}
                {helperText && !error && <span className="form-helper">{helperText}</span>}
            </div>
        )
    }
)

Input.displayName = 'Input'

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
    label?: string
    error?: string
    isRequired?: boolean
    helperText?: string
    options: { value: string | number; label: string }[]
    placeholder?: string
    onChange?: (value: string) => void
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
    ({ label, error, isRequired, helperText, options, placeholder, className = '', onChange, ...props }, ref) => {
        const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
            if (onChange) {
                onChange(e.target.value)
            }
        }

        return (
            <div className="form-group">
                {label && (
                    <label className="form-label">
                        {label}
                        {isRequired && <span className="form-label__required">*</span>}
                    </label>
                )}
                <div className={`form-input-wrapper ${error ? 'form-input-wrapper--error' : ''}`}>
                    <select
                        ref={ref}
                        className={`form-select ${className}`}
                        onChange={handleChange}
                        {...props}
                    >
                        {placeholder && (
                            <option value="" disabled>
                                {placeholder}
                            </option>
                        )}
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <span className="form-select__icon">
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                            <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                </div>
                {error && <span className="form-error">{error}</span>}
                {helperText && !error && <span className="form-helper">{helperText}</span>}
            </div>
        )
    }
)

Select.displayName = 'Select'

interface FormRowProps {
    children: ReactNode
    columns?: 1 | 2 | 3 | 4
}

export const FormRow: React.FC<FormRowProps> = ({ children, columns = 1 }) => {
    return <div className={`form-row form-row--cols-${columns}`}>{children}</div>
}

interface FormSectionProps {
    title: string
    description?: string
    children: ReactNode
}

export const FormSection: React.FC<FormSectionProps> = ({ title, description, children }) => {
    return (
        <div className="form-section">
            <div className="form-section__header">
                <h3 className="form-section__title">{title}</h3>
                {description && <p className="form-section__description">{description}</p>}
            </div>
            <div className="form-section__content">{children}</div>
        </div>
    )
}
