import client from '@/graphql/apollo-client'
import '@/styles/main.scss'
import { ApolloProvider } from '@apollo/client'
import { HeroUIProvider } from '@heroui/react'

import { Toaster } from 'react-hot-toast'
import type { AppProps } from 'next/app'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ApolloProvider client={client}>
      <HeroUIProvider>
        <Component {...pageProps} />
        <Toaster position="top-right" />
      </HeroUIProvider>
    </ApolloProvider>
  )
}
