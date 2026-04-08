import React, { useEffect, useRef, useState } from 'react'

type TScannerInputProps = {
    onSubmit: (value: string) => void
    isLoading?: boolean
    label?: string
    placeholder?: string
    autoFocus?: boolean
    clearOnSubmit?: boolean
    error?: boolean
    success?: boolean
}

const ScannerInput: React.FC<TScannerInputProps> = ({
    onSubmit,
    isLoading = false,
    label = 'Escanear Código',
    placeholder = 'Haga click y escanee...',
    autoFocus = true,
    clearOnSubmit = true,
    error = false,
    success = false
}) => {
    const [value, setValue] = useState('')
    const inputRef = useRef<HTMLInputElement>(null)

    // Keep focus on the input if autoFocus is true
    useEffect(() => {
        if (autoFocus && !isLoading) {
            const timeout = setTimeout(() => {
                inputRef.current?.focus()
            }, 100)
            return () => clearTimeout(timeout)
        }
    }, [autoFocus, isLoading, success, error])

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            if (value.trim()) {
                onSubmit(value.trim())
                if (clearOnSubmit) {
                    setValue('')
                }
            }
        }
    }

    // Visual status
    const getWrapperClass = () => {
        if (error) return 'bg-red-50' // Could use SCSS class like .form__group--error
        if (success) return 'bg-green-50'
        return ''
    }

    return (
        <div className={`form__group ${getWrapperClass()}`}>
            {label && <label className="form__label text-lg">{label}</label>}
            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    className={`form__input text-2xl font-mono font-bold h-16 ${error ? 'form__input--error' : ''} ${success ? 'form__input--success' : ''}`}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isLoading}
                />
                {isLoading && (
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                    </div>
                )}
            </div>
            <p className="form__help">Presione Enter o gatille el scanner</p>
        </div>
    )
}

export default ScannerInput
