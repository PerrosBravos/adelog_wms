import React from 'react'
import ReactDOM from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import IconSelector from '@/components/molecules/IconSelector'

// import { Button, IconSelector } from 'ui'

type ModalProps = {
  children: React.ReactNode
  width?: 'small' | 'medium' | 'large' | 'extraSmall' | 'compact' | 'fit'
  show: boolean
  headerText?: string
  ctaText?: string
  onSubmit?: any
  onCancel?: () => void
  onCloseIcon?: boolean
  typeEvent?: 'submit' | 'button' | 'reset'
  idForm?: string
  paddingX?: string
  paddingY?: string
  isSubmiting?: boolean
}

const Modal = ({
  children,
  width = 'medium',
  show = false,
  headerText,
  ctaText = 'Envíar',
  onSubmit = () => { },
  onCancel = () => { },
  typeEvent = 'submit',
  idForm,
  paddingX = 'px-6',
  paddingY = 'py-6',
  onCloseIcon,
  isSubmiting
}: ModalProps) => {
  const modalWidth = {
    extraSmall: 'max-w-xs',
    compact: 'max-w-md',
    fit: 'max-w-[500px]',
    small: 'max-w-lg',
    medium: 'max-w-4xl',
    large: 'max-w-6xl'
  }

  // useEffect(() => {
  //   const handleKeyDown = (event: KeyboardEvent) => {
  //     event.preventDefault()
  //     console.log('key press', event.key, 'shodw', show)
  //     if (event.key === 'Escape' && show) {
  //       console.log('ESCAPE press')
  //       onCancel()
  //     }
  //   }
  //   document.addEventListener('keydown', handleKeyDown)
  //   return () => {
  //     document.removeEventListener('keydown', handleKeyDown)
  //   }
  // }, [show])
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  if (!mounted || !show) return null

  return ReactDOM.createPortal(
    <AnimatePresence mode='wait'>
      return ReactDOM.createPortal(
      <AnimatePresence mode='wait'>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(4px)'
          }}
        >
          <div
            className={modalWidth[width]}
            style={{
              position: 'relative',
              width: width === 'fit' ? 'fit-content' : '100%',
              backgroundColor: 'white',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
              margin: '0 12px'
            }}
          >
            {
              (!headerText && onCloseIcon) &&
              <div
                style={{ position: 'absolute', top: '12px', right: '16px', cursor: 'pointer', zIndex: 10 }}
                onClick={onCancel}
              >
                <IconSelector
                  name="close"
                  color='text-gray-500 hover:text-gray-700 transition-colors'
                />
              </div>
            }
            {
              headerText &&
              <>
                <div
                  className="bg-primary text-white"
                  style={{ position: 'relative', width: '100%', padding: '16px 24px' }}
                >
                  <h1 style={{ textAlign: 'center', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '0.05em', margin: 0 }}>{headerText}</h1>
                  <div
                    style={{ position: 'absolute', top: '12px', right: '16px', cursor: 'pointer' }}
                    onClick={onCancel}
                  >
                    <IconSelector
                      name="close"
                    />
                  </div>
                </div>
              </>
            }
            <div className={`${paddingX} ${paddingY}`} style={{ overflowY: 'auto' }}>
              {children}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>,
      document.body
      )
    </AnimatePresence>,
    document.body
  )
}

export default Modal
