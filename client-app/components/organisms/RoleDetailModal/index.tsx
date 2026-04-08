import React from 'react'
import { Modal } from '@/components/molecules/Modal'
import { Button } from '@/components/atoms/Button'
import { PencilIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline'
import { useRouter } from 'next/router'
import { ROLES_ROUTE } from '@/utils/routes'

interface RoleDetailModalProps {
    isOpen: boolean
    onClose: () => void
    role: any
}

export const RoleDetailModal: React.FC<RoleDetailModalProps> = ({
    isOpen,
    onClose,
    role
}) => {
    const router = useRouter()

    if (!role) return null

    const handleEdit = () => {
        router.push(`${ROLES_ROUTE.url}/edit/${role.id}`)
        onClose()
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`Detalles del Rol: ${role.name}`}
            size="lg"
        >
            <div style={{ padding: '8px 0' }}>
                {/* Role Information */}
                <div style={{ marginBottom: '32px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#111827', marginBottom: '16px' }}>
                        Información General
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <span style={{ fontWeight: 500, color: '#6b7280' }}>Código:</span>
                            <span style={{ color: '#111827' }}>{role.code || 'N/A'}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <span style={{ fontWeight: 500, color: '#6b7280' }}>Descripción:</span>
                            <span style={{ color: '#111827' }}>{role.description || 'Sin descripción'}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <span style={{ fontWeight: 500, color: '#6b7280' }}>Usuarios con este rol:</span>
                            <span style={{
                                fontWeight: 600,
                                color: role.usersCount > 0 ? '#1e40af' : '#6b7280'
                            }}>
                                {role.usersCount} {role.usersCount === 1 ? 'usuario' : 'usuarios'}
                            </span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <span style={{ fontWeight: 500, color: '#6b7280' }}>Estado:</span>
                            <span style={{
                                color: role.status ? '#16a34a' : '#dc2626',
                                fontWeight: 600
                            }}>
                                {role.status ? 'Activo' : 'Inactivo'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Permissions Section */}
                <div style={{ marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#111827', marginBottom: '16px' }}>
                        Permisos y Accesos
                    </h3>

                    {/* Modules Permissions */}
                    {role.modules && role.modules.length > 0 ? (
                        <div style={{ marginBottom: '20px' }}>
                            <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#4b5563', marginBottom: '12px' }}>
                                Permisos por Módulo
                            </h4>
                            <div style={{
                                border: '1px solid #e5e7eb',
                                borderRadius: '8px',
                                overflow: 'hidden'
                            }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                                            <th style={{ padding: '12px', textAlign: 'left', fontSize: '13px', fontWeight: 600, color: '#6b7280' }}>
                                                Módulo
                                            </th>
                                            <th style={{ padding: '12px', textAlign: 'center', fontSize: '13px', fontWeight: 600, color: '#6b7280' }}>
                                                Permiso
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {role.modules.map((modulePermission: any, index: number) => (
                                            <tr key={index} style={{ borderBottom: index < role.modules.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                                                <td style={{ padding: '12px', fontSize: '14px', color: '#111827' }}>
                                                    {modulePermission.module}
                                                </td>
                                                <td style={{ padding: '12px', textAlign: 'center' }}>
                                                    <span style={{
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '6px',
                                                        padding: '4px 12px',
                                                        borderRadius: '12px',
                                                        fontSize: '13px',
                                                        fontWeight: 500,
                                                        background: modulePermission.permission === 'RW' ? '#dcfce7' : '#dbeafe',
                                                        color: modulePermission.permission === 'RW' ? '#16a34a' : '#1e40af'
                                                    }}>
                                                        {modulePermission.permission === 'RW' ? (
                                                            <>
                                                                <CheckCircleIcon style={{ width: '16px', height: '16px' }} />
                                                                Lectura y Escritura
                                                            </>
                                                        ) : (
                                                            <>
                                                                <CheckCircleIcon style={{ width: '16px', height: '16px' }} />
                                                                Solo Lectura
                                                            </>
                                                        )}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ) : (
                        <div style={{
                            padding: '16px',
                            background: '#f9fafb',
                            borderRadius: '8px',
                            textAlign: 'center',
                            color: '#6b7280'
                        }}>
                            No hay permisos de módulos definidos
                        </div>
                    )}

                    {/* Page Access */}
                    {role.pages && role.pages.length > 0 && (
                        <div>
                            <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#4b5563', marginBottom: '12px' }}>
                                Acceso a Páginas
                            </h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {role.pages.map((page: any, index: number) => (
                                    <span
                                        key={index}
                                        style={{
                                            display: 'inline-block',
                                            padding: '6px 12px',
                                            background: '#e0e7ff',
                                            color: '#3730a3',
                                            borderRadius: '6px',
                                            fontSize: '13px',
                                            fontWeight: 500
                                        }}
                                    >
                                        {page.url}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                    <Button
                        type="button"
                        variant="outline"
                        size="md"
                        onClick={onClose}
                    >
                        Cerrar
                    </Button>
                    <Button
                        type="button"
                        variant="primary"
                        size="md"
                        icon={<PencilIcon style={{ width: '18px', height: '18px' }} />}
                        onClick={handleEdit}
                    >
                        Editar Rol
                    </Button>
                </div>
            </div>
        </Modal>
    )
}
