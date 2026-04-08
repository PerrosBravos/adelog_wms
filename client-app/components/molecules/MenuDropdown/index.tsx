import React from 'react'
import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@heroui/react'
import IconSelector from '../IconSelector'
interface MenuDropdownProps {
  items: {
    content: string | React.ReactNode
    disabled: boolean
    onClick: () => void
  }[]
}
const MenuDropdown = ({ items }: MenuDropdownProps) => {
  return (
    <div className="flex items-center gap-4">
      <Dropdown placement="bottom-end">
        <DropdownTrigger>
          <button className='w-fit m-auto rounded-full outline-none appearance-none'>
            <IconSelector name='menu-selector' color='text-primary'/>
          </button>
        </DropdownTrigger>
        <DropdownMenu aria-label="Dynamic Actions">
          {items.map((item, idx) => (
            <DropdownItem isDisabled={item.disabled} key={idx} onClick={item.onClick}>
              {item.content}
            </DropdownItem>
          ))}
        </DropdownMenu>
      </Dropdown>
    </div>
  )
}

export default MenuDropdown
