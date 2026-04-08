import Head from 'next/head'
import React, { useState } from 'react'
import Sidebar from './sidebar'
import { ICurrentUser } from '@/interfaces/currentUser.interface'
import { Spinner } from '@heroui/react'
import BackButton from './BackButton'

type TAdministrationLayoutProps = {
  children: React.ReactNode
  user: ICurrentUser
  loading?: boolean
  pageTitle?: string
  backButton?: true
  backButtonRules?: {
    customBackClick?: () => void
    buttonText?: string
  }
}

const AdministrationLayout: React.FC<TAdministrationLayoutProps> = ({ children, user, loading, pageTitle = 'Inicio', backButton = false, backButtonRules }) => {
  const [sidebarOpen, setsidebarOpen] = useState(true)
  return (
    <>
      <Head>
        <title>{`${pageTitle} | Adelog`}</title>
      </Head>
      <div className="layout">
        <div className="layout__sidebar">
          <Sidebar user={user} isSidebarOpen={sidebarOpen} setSidebar={setsidebarOpen} />
        </div>
        <main className={`layout__main ${sidebarOpen ? 'layout__main--expanded' : ''}`}>
          <div className='layout__content relative'>
            {loading
              ? <div className='left-0 top-0 absolute bg-gray-500 bg-opacity-40 z-40 w-full h-full flex items-center justify-center rounded-lg'>
                <Spinner size='lg' label='Cargando...' className='w-28 h-28 z-50' />
              </div>
              : <></>
            }
            <div className={`${loading ? 'blur-sm' : ''}`}>
              {backButton && <BackButton {...backButtonRules} />}
              {children}
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default AdministrationLayout
