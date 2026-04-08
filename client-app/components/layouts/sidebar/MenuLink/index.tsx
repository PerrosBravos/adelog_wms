import IconSelector, { TIconNames } from '@/components/molecules/IconSelector'
import Link from 'next/link'
import { useRouter } from 'next/router'
import React, { useState } from 'react'

type TMenuLinkProps = {
  isSidebarOpen: boolean
  text: string
  icon?: TIconNames | null
  detailView?: boolean
  link?: string
  subMenuIsOpen?: boolean | null
  onClick?: () => void
}

const MenuLink: React.FC<TMenuLinkProps> = ({ isSidebarOpen, icon, link, text, subMenuIsOpen, onClick = () => { } }) => {
  const router = useRouter()
  // Determine active state - simple exact match or includes for submenus
  const isCurrent = link ? (link === '/' ? router.asPath === '/' : router.asPath.startsWith(link)) : false

  // Wrapper for common content
  const content = (
    <>
      {icon && <IconSelector name={icon} className="sidebar__menu-icon" />}
      <span className="sidebar__menu-text">{text}</span>
      {typeof subMenuIsOpen === 'boolean' && (
        <IconSelector
          name='down-arrow'
          width='w-4'
          stroke={3}
          className={`transition-transform duration-300 ml-auto ${subMenuIsOpen ? 'rotate-180' : 'rotate-0'}`}
        />
      )}
    </>
  )

  if (!link) {
    return (
      <div className="sidebar__menu-item">
        <button
          onClick={onClick}
          type='button'
          className={`w-full ${isCurrent ? 'active' : ''}`}
        >
          {content}
        </button>
      </div>
    )
  }

  return (
    <div className="sidebar__menu-item">
      <Link
        href={link}
        className={isCurrent ? 'active' : ''}
      >
        {content}
      </Link>
    </div>
  )
}

export default MenuLink
