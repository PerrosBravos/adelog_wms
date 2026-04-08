import React from 'react'

interface FormRowProps {
    children: React.ReactNode
    columns?: 1 | 2 | 3 | 4
    className?: string
}

const FormRow: React.FC<FormRowProps> = ({
    children,
    columns = 2,
    className = ''
}) => {
    const getColumnClass = () => {
        return `form-row--cols-${columns}`
    }

    return (
        <div className={`form-row ${getColumnClass()} ${className}`}>
            {children}
        </div>
    )
}

export default FormRow
