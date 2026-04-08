import { GetServerSidePropsContext } from 'next'
import cookie from 'cookie'
import apolloClientSSR from './apollo-ssr'
import { CURRENT_USER } from 'utils/queries'
import { GetCurrentUserQuery } from './graphql-types'
import { USER_TOKEN_COOKIE } from '@/utils/constants'
import { LOGIN_ROUTE } from '@/utils/routes'

export function getAuthToken(ctx: GetServerSidePropsContext) {
  if (!ctx.req.headers.cookie) return null
  const cookiesParsed = cookie.parse(ctx.req.headers.cookie)
  if (cookiesParsed[USER_TOKEN_COOKIE]) return cookiesParsed[USER_TOKEN_COOKIE]
  return null
}

export const authUserHeader = async (ctx: GetServerSidePropsContext, getBusiness?: boolean) => {
  const authToken = getAuthToken(ctx)
  const errorResponse = {
    redirect: {
      permanent: false,
      destination: LOGIN_ROUTE.url
    }
  }
  try {
    if (!authToken) return errorResponse
    // Get the user's session based on the request
    const { data } = await apolloClientSSR.query<GetCurrentUserQuery>({
      query: CURRENT_USER,
      fetchPolicy: 'network-only',
      context: {
        headers: {
          authorization: `Bearer ${authToken}`
        }
      }
    })
    if (!data.currentUser) return errorResponse
    if (!data.currentUser.data) return errorResponse

    // If there is a user, return the current session
    return { props: { user: data.currentUser.data } }
  } catch (error) {
    console.log(error)
    return errorResponse
  }
}
