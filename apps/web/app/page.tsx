import { PrismaClient } from '@prisma/client'

export default async function Page() {
  const prisma = new PrismaClient()
  const users = await prisma.user.findMany()
  const todos = await prisma.todos.findMany()

  return (
    <div className='flex justify-center items-center h-100vh'>
      <h1>Welcome to the Web App</h1>
      <h2>Users:</h2>
      <ul className="text-blue-500 text-lg font-semibold mb-4">
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      <h2>Todos</h2>
      <ul className="text-blue-500 text-lg font-semibold mb-4">
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>


    </div>
  )

}

export const dynamic = "force-dynamic";