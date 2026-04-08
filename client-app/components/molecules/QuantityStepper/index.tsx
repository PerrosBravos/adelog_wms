import React from 'react'
import { PlusIcon, MinusIcon } from '@heroicons/react/24/outline'
import styles from './QuantityStepper.module.scss'

interface QuantityStepperProps {
    value: number | string
    onChange: (value: string) => void
    label?: string
    min?: number
    placeholder?: string
    disabled?: boolean
}

const QuantityStepper: React.FC<QuantityStepperProps> = ({
    value,
    onChange,
    label,
    min = 0,
    placeholder = '0',
    disabled = false
}) => {
    const handleDecrement = () => {
        const currentVal = typeof value === 'string' ? parseInt(value) || 0 : value
        if (currentVal > min) {
            onChange((currentVal - 1).toString())
        }
    }

    const handleIncrement = () => {
        const currentVal = typeof value === 'string' ? parseInt(value) || 0 : value
        onChange((currentVal + 1).toString())
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value)
    }

    return (
        <div className={styles.stepper}>
            <div className={`${styles.stepper__controls} ${disabled ? styles['stepper__controls--disabled'] : ''}`}>
                <button
                    type="button"
                    onClick={handleDecrement}
                    disabled={disabled}
                    className={styles.stepper__btn}
                >
                    <MinusIcon />
                </button>
                <input
                    type='number'
                    min={min}
                    placeholder={placeholder}
                    value={value}
                    onChange={handleChange}
                    disabled={disabled}
                    className={styles.stepper__input}
                />
                <button
                    type="button"
                    onClick={handleIncrement}
                    disabled={disabled}
                    className={styles.stepper__btn}
                >
                    <PlusIcon />
                </button>
            </div>
            {label && (
                <span className={styles.stepper__label}>
                    {label}
                </span>
            )}
        </div>
    )
}

export default QuantityStepper
