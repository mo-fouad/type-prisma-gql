import { prisma } from './db'

async function main() {
  const alice = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: { email: 'alice@example.com', name: 'Alice' },
  })

  const bob = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: { email: 'bob@example.com', name: 'Bob' },
  })

  // SQLite does not support createMany({ skipDuplicates }), so only seed posts once.
  if ((await prisma.post.count()) === 0) {
    await prisma.post.createMany({
      data: [
        { title: 'Hello GraphQL', content: 'My first post', published: true, authorId: alice.id },
        { title: 'Draft post', content: 'Work in progress', published: false, authorId: alice.id },
        { title: 'Prisma is great', content: 'Using Prisma 7', published: true, authorId: bob.id },
      ],
    })
  }

  console.log('Seed complete. Users: Alice, Bob. Posts: 3.')
}

main().catch(console.error).finally(() => prisma.$disconnect())
