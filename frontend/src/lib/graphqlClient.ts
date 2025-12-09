import { GraphQLClient } from 'graphql-request'

export const backendBase = (import.meta.env.PUBLIC_PAYLOAD_URL || 'https://admin.publicbgmjs.com').replace(/\/$/, '')

export const graphqlClient = new GraphQLClient(`${backendBase}/api/graphql`)
