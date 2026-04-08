import React, { useState } from 'react'
import { useRouter } from 'next/router'
import MenuLink from '../MenuLink'
// import Accordion from '@/components/molecules/Accordion'
import { TIconNames } from '@/components/molecules/IconSelector'
import Accordion from '@/components/molecules/Accordion'

type TSubMenuLinkProps = {
  isSidebarOpen: boolean
  text: string
  icon?: TIconNames | null
  detailView?: boolean
  link?: string
  subMenu: {
    text: string
    icon?: TIconNames | null
    detailView?: boolean
    link?: string
  }[]
}

const SubMenu: React.FC<TSubMenuLinkProps> = ({ isSidebarOpen, text, icon, detailView, subMenu }) => {
  const router = useRouter()
  // Use useEffect or just derived state for isOpen to react to route changes, but useState is fine for simple toggle
  const [isOpen, setIsOpen] = useState(subMenu.map(sub => sub.link).includes(router.asPath))

  return (
    <>
      <MenuLink onClick={() => setIsOpen(!isOpen)} subMenuIsOpen={isOpen} isSidebarOpen={isSidebarOpen} text={text} icon={icon} />
      <Accordion isOpen={isOpen} setIsOpen={setIsOpen} >
        <div className='pl-4 bg-black bg-opacity-10'>
          {subMenu.map((item, idx) => (
            <MenuLink key={idx} isSidebarOpen={isSidebarOpen} text={item.text} icon={item.icon} link={item.link} />
          ))}
        </div>
      </Accordion>
    </>
  )
}

export default SubMenu
