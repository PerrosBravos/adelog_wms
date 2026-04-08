import Head from 'next/head'
import React from 'react'
import { ICurrentUser } from '@/interfaces/currentUser.interface'
import { Spinner, Button, Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/react'
import { useRouter } from 'next/router'
import Cookies from 'universal-cookie'
import { USER_TOKEN_COOKIE } from '@/utils/constants'

type TScannerLayoutProps = {
    children: React.ReactNode
    user: ICurrentUser
    loading?: boolean
    pageTitle?: string
    showBackButton?: boolean
}

const cookies = new Cookies()

const ScannerLayout: React.FC<TScannerLayoutProps> = ({
    children,
    user,
    loading,
    pageTitle = 'Scanner',
    showBackButton = true
}) => {
    const router = useRouter()

    const handleLogout = () => {
        cookies.remove(USER_TOKEN_COOKIE, { path: '/' })
        router.push('/login')
    }

    return (
        <>
            <Head>
                <title>{`${pageTitle} | Scanner`}</title>
                <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
            </Head>
            <main className="min-h-screen bg-gray-100 flex flex-col">
                {/* Top Header */}
                <header className="bg-white px-4 py-3 shadow-sm flex items-center justify-between sticky top-0 z-50">
                    <div className="flex items-center gap-3">
                        {showBackButton && (
                            <Button
                                isIconOnly
                                variant="light"
                                onPress={() => router.back()}
                                className="text-gray-600"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                                </svg>
                            </Button>
                        )}
                        <h1 className="text-xl font-bold text-gray-800 truncate max-w-[200px]">{pageTitle}</h1>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-600 hidden md:block">{user.name}</span>
                        <Dropdown placement="bottom-end">
                            <DropdownTrigger>
                                <Avatar
                                    as="button"
                                    className="transition-transform"
                                    name={user.name}
                                    size="sm"
                                    src={`https://ui-avatars.com/api/?name=${user.name}+${user.lastName}&background=0D8ABC&color=fff`}
                                />
                            </DropdownTrigger>
                            <DropdownMenu aria-label="Profile Actions" variant="flat">
                                <DropdownItem key="dashboard" onPress={() => router.push('/')}>
                                    Ir al Admin
                                </DropdownItem>
                                <DropdownItem key="logout" color="danger" onPress={handleLogout}>
                                    Cerrar Sesión
                                </DropdownItem>
                            </DropdownMenu>
                        </Dropdown>
                    </div>
                </header>

                {/* Content */}
                <div className="flex-1 relative w-full max-w-3xl mx-auto p-4 flex flex-col">
                    {loading ? (
                        <div className="absolute inset-0 bg-white/80 z-40 flex items-center justify-center rounded-xl">
                            <Spinner size="lg" label="Procesando..." color="primary" />
                        </div>
                    ) : null}

                    <div className={`flex-1 flex flex-col ${loading ? 'opacity-50 pointer-events-none' : ''}`}>
                        {children}
                    </div>
                </div>
            </main>
        </>
    )
}

export default ScannerLayout
