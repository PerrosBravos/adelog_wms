import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@heroui/react'
import IconSelector from '../IconSelector'

type TableNameHeadersProps = {
  title: string;
  onUpClick?: () => void;
  onDownClick?: () => void;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

const TableNameHeaders = ({ title, onUpClick, onDownClick, width, align = 'left' }: TableNameHeadersProps) => {
  return (
    <th className="table-header" style={{ width: width, textAlign: align }}>
      <div className="table-header__content" style={{ justifyContent: align === 'right' ? 'flex-end' : align === 'center' ? 'center' : 'flex-start' }}>
        {title}
        {(onUpClick || onDownClick) && (
          <div className="table-header__actions">
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <button className='table-header__action-btn'>
                  <IconSelector name='sort' width="w-4" />
                </button>
              </DropdownTrigger>
              <DropdownMenu aria-label="Dynamic Actions">
                {onUpClick
                  ? <DropdownItem onClick={onUpClick} key="up">
                    <div className="flex gap-2 items-center">
                      <IconSelector name='arrow-up' width="w-4" />
                      Ordenar ascendentemente
                    </div>
                  </DropdownItem>
                  : <DropdownItem key="placeholder-up" className="hidden" />
                }
                {onDownClick
                  ? <DropdownItem onClick={onDownClick} key="down">
                    <div className="flex gap-2 items-center">
                      <IconSelector name='arrow-down' width="w-4" />
                      Ordenar descendentemente
                    </div>
                  </DropdownItem>
                  : <DropdownItem key="placeholder-down" className="hidden" />
                }
              </DropdownMenu>
            </Dropdown>
          </div>
        )}
      </div>
    </th>
  )
}

export default TableNameHeaders
