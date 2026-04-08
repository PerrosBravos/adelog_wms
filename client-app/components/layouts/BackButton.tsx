import React, { FC } from 'react'
import IconSelector from '../molecules/IconSelector'
import { useRouter } from 'next/router'

type TBackButtonProps = {
  customBackClick?: () => void
  buttonText?: string
}

const BackButton: FC<TBackButtonProps> = ({ customBackClick, buttonText = 'Volver' }) => {
  const router = useRouter()

  const onBackClick = () => {
    if (!customBackClick) return router.back()
    customBackClick()
  }
  return (
    <button onClick={onBackClick} type='button' className='btn btn--primary btn--rounded shadow-lg mb-4'>
      <IconSelector name='left-arrow' />
      <p>{buttonText}</p>
    </button>
  )
}

export default BackButton
