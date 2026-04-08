import apolloClientSSR from '@/graphql/apollo-ssr'
import { getAuthToken } from '@/graphql/authSSR'
import { GetCurrentUserQuery, StatusEnum, useLoginLazyQuery } from '@/graphql/graphql-types'
import Message from '@/lib/message'
import { USER_TOKEN_COOKIE } from '@/utils/constants'
import { CURRENT_USER } from '@/utils/queries'
import { DASHBOARD_ROUTE } from '@/utils/routes'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import Cookies from 'universal-cookie'
import { CustomInput } from '@/components/atoms/CustomInput'
import { CustomButton } from '@/components/atoms/CustomButton'

type TLoginInput = {
  email: string
  password: string
}

type LoginProps = {
  deleteCookie?: boolean
}

const cookies = new Cookies()

const LoginPage: NextPage<LoginProps> = ({ deleteCookie }) => {
  if (deleteCookie) {
    cookies.remove(USER_TOKEN_COOKIE)
  }

  const router = useRouter()
  const { control, handleSubmit, formState: { errors } } = useForm<TLoginInput>({
    defaultValues: {
      email: '',
      password: ''
    }
  })

  const [login, { loading: isSubmitingLogin }] = useLoginLazyQuery({
    fetchPolicy: 'network-only',
    onError(error) {
      console.log('🚀 ~ file: login.tsx:17 ~ onError ~ error:', error)
      Message.errorMessage('No se puede iniciar sesión en este momento, intentelo nuevamente')
    }
  })

  const onHandleLogin = (form: TLoginInput) => {
    login({
      variables: {
        email: form.email,
        password: form.password
      },
      onCompleted(data) {
        if (!data.login.data || data.login.status !== StatusEnum.OK) {
          if (cookies.get(USER_TOKEN_COOKIE)) cookies.remove(USER_TOKEN_COOKIE)
          return Message.errorMessage(data.login.message)
        }
        Message.okMessage(data.login.message)
        cookies.set(USER_TOKEN_COOKIE, data.login.data, {
          path: '/',
          httpOnly: false,
          maxAge: 60 * 60 * 24 * 30,
          secure: process.env.ENV === 'production'
        })
        router.push('/')
      }
    })
  }

  return (
    <div className='auth-page'>
      {/* Left Sidebar - Branding */}
      <div className='auth-sidebar'>
        <div className='auth-sidebar__content'>
          <div className='auth-sidebar__logo'>
            <img src='/logo-zp.png' alt="Zona Portátil" />
          </div>
          <h1 className='auth-sidebar__title'>Gestión Logística Integral</h1>
          <p className='auth-sidebar__subtitle'>
            Plataforma completa para la administración de inventarios, control de stock y gestión de almacenes.
          </p>
        </div>
      </div>

      {/* Right Content - Login Form */}
      <div className='auth-content'>
        <div className='auth-content__wrapper'>
          <div className='auth-content__header'>
            <h2 className='auth-content__welcome'>Bienvenido</h2>
            <p className='auth-content__instruction'>Inicia sesión para acceder al sistema</p>
          </div>

          <form onSubmit={handleSubmit(onHandleLogin)} className='auth-content__form'>
            <Controller
              name='email'
              control={control}
              rules={{ required: 'El correo es requerido' }}
              render={({ field }) => (
                <CustomInput
                  {...field}
                  type="email"
                  label="Correo electrónico"
                  placeholder="correo@ejemplo.cl"
                  isRequired
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              name='password'
              control={control}
              rules={{ required: 'La contraseña es requerida' }}
              render={({ field }) => (
                <CustomInput
                  {...field}
                  type="password"
                  label="Contraseña"
                  placeholder="Ingresa tu contraseña"
                  isRequired
                  error={errors.password?.message}
                />
              )}
            />

            <CustomButton
              type='submit'
              variant='primary'
              fullWidth
              isLoading={isSubmitingLogin}
            >
              Iniciar Sesión
            </CustomButton>
          </form>

          <footer className='auth-content__footer'>
            <p>Zona Portátil - Sistema de Gestión Logística</p>
          </footer>
        </div>
      </div>
    </div>
  )
}

export default LoginPage

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  try {
    const authToken = getAuthToken(ctx)
    const { data } = await apolloClientSSR.query<GetCurrentUserQuery>({
      query: CURRENT_USER,
      fetchPolicy: 'network-only',
      context: {
        headers: {
          authorization: `Bearer ${authToken}`
        }
      }
    })
    if (data.currentUser.status !== StatusEnum.OK || !data.currentUser.data) {
      return { props: { deleteCookie: true } }
    }
    // If there is a user, redirect to dashboard
    return {
      redirect: {
        permanent: false,
        destination: DASHBOARD_ROUTE.url
      }
    }
  } catch (error) {
    console.log('error ', error)
    return { props: { deleteCookie: true } }
  }
}
