import express from 'express'
import cors from 'cors'
import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@as-integrations/express5'
import { prisma } from './db'
import { buildSchema } from 'type-prisma-gql'
import { UserResolver, PostResolver } from './resolvers'

async function main() {
  const schema = await buildSchema({
    resolvers: [UserResolver, PostResolver],
  })

  const server = new ApolloServer({ schema })
  await server.start()

  const app = express()
  app.use(cors())
  app.use(express.json())
  app.use(
    '/graphql',
    expressMiddleware(server, {
      context: async () => ({ prisma }),
    })
  )

  const port = Number(process.env.PORT ?? 4000)
  app.listen(port, () => {
    console.log(`Server ready at http://localhost:${port}/graphql`)
  })
}

main().catch(console.error)
