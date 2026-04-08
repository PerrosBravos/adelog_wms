import React from 'react'
import MenuLink from './MenuLink'
import SubMenu from './SubMenu'
import IconSelector, { TIconNames } from '@/components/molecules/IconSelector'
import { ICurrentUser } from '@/interfaces/currentUser.interface'
import { buildSidebarMenu } from '@/helpers/index'
import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@heroui/react'
import Cookies from 'universal-cookie'
import { USER_TOKEN_COOKIE } from '@/utils/constants'
import { useRouter } from 'next/router'
import Link from 'next/link'

export type TMenuStructure = {
  text: string
  link?: string
  icon?: TIconNames | null
  subMenu?: {
    text: string
    link?: string
    icon?: TIconNames | null
  }[]
}[]

type TSidebarProps = {
  setSidebar: (visible: boolean) => void
  isSidebarOpen: boolean
  user: ICurrentUser
}
const Sidebar: React.FC<TSidebarProps> = ({
  setSidebar,
  isSidebarOpen,
  user
}) => {
  const cookies = new Cookies()
  const router = useRouter()
  const { roleInfo: role } = user || {}
  const menu = buildSidebarMenu(role)
  const onHandleLogOut = () => {
    cookies.remove(USER_TOKEN_COOKIE)
    router.push('/login')
  }
  return (
    <>
      {/* Mobile backdrop */}
      <div
        onClick={() => setSidebar(false)}
        className={`sidebar__backdrop ${isSidebarOpen ? 'active' : ''}`}
        aria-hidden="true"
      />

      <aside className={`sidebar ${isSidebarOpen ? 'sidebar--expanded' : 'sidebar--collapsed'}`}>
        <div className="sidebar__logo">
          <Link href="/">
            {/* We can use different logos or just one responsive one. simpler to use one for now or CSS hide */}
            <div className="sidebar__logo-full">
              <img src='/logo-zp.png' alt="Logo Zona Portátil" />
            </div>
            <div className="sidebar__logo-icon">
              <img src='/logo-zp.png' alt="Logo" style={{ objectFit: 'cover', objectPosition: 'left' }} />
            </div>
          </Link>
        </div>

        <nav className="sidebar__nav">
          {menu.map((menuItem, idx) => {
            return (!menuItem.subMenu
              ? <MenuLink key={menuItem.link} isSidebarOpen={isSidebarOpen} text={menuItem.text} icon={menuItem.icon} link={menuItem.link} />
              : <SubMenu key={menuItem.link || idx} isSidebarOpen={isSidebarOpen} text={menuItem.text} icon={menuItem.icon} subMenu={menuItem.subMenu} />)
          })}
        </nav>

        <button
          onClick={() => setSidebar(!isSidebarOpen)}
          type='button'
          className="sidebar__toggle"
          title={isSidebarOpen ? "Colapsar menú" : "Expandir menú"}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-5 h-5 text-white"
            style={{ transform: isSidebarOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        <div className="sidebar__user">
          <Dropdown placement="top-start">
            <DropdownTrigger>
              <button type='button' className="sidebar__user-btn">
                <div className="sidebar__user-avatar">
                  <IconSelector name='user' className="w-6 h-6 text-white" />
                </div>
                <div className="sidebar__user-info flex-1 overflow-hidden">
                  <p className="sidebar__user-name text-sm font-semibold text-white truncate">{user.name} {user.lastName}</p>
                  {user.roleInfo && <p className="sidebar__user-role text-xs text-white/70 truncate">{user.roleInfo.name}</p>}
                </div>
              </button>
            </DropdownTrigger>
            <DropdownMenu
              aria-label="User Actions"
              className="sidebar__dropdown-menu"
            >
              <DropdownItem onClick={onHandleLogOut} key="logout" className="text-danger" color="danger">
                Cerrar sesión
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
