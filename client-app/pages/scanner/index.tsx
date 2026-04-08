import React from 'react'
import { GetServerSideProps, NextPage } from 'next'
import { authUserHeader } from '@/graphql/authSSR'
import { IPageBaseProps } from '@/interfaces/global.interface'
import ScannerLayout from '@/components/layouts/ScannerLayout'
import { Button } from '@heroui/react'
import { useRouter } from 'next/router'

const ScannerDashboard: NextPage<IPageBaseProps> = ({ user }) => {
    const router = useRouter()

    const modules = [
        {
            title: 'Consultar Stock',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
            ),
            path: '/scanner/check-stock',
            color: 'bg-blue-600'
        },
        // Future placeholders
        {
            title: 'Recepción (WIP)',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
            ),
            path: '#',
            color: 'bg-gray-400',
            disabled: true
        }
    ]

    return (
        <ScannerLayout user={user} pageTitle="Menú Scanner" showBackButton={false}>
            <div className="grid grid-cols-2 gap-4 mt-6">
                {modules.map((mod, idx) => (
                    <Button
                        key={idx}
                        onPress={() => !mod.disabled && router.push(mod.path)}
                        className={`h-40 flex flex-col items-center justify-center rounded-2xl shadow-md ${mod.color} text-white`}
                        isDisabled={mod.disabled}
                    >
                        {mod.icon}
                        <span className="text-lg font-bold text-center leading-tight">{mod.title}</span>
                    </Button>
                ))}
            </div>

            <div className="mt-auto mb-4 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                <p className="text-sm text-yellow-800 text-center">
                    Modo "Gun" activado. <br />Diseñado para PDA y Scanners.
                </p>
            </div>
        </ScannerLayout>
    )
}

export default ScannerDashboard

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
