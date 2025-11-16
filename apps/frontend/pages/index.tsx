import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-8 bg-white rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Mini Compete — Frontend (clean v4)</h1>
        <ul className="space-y-2">
          <li><Link className="text-blue-600" href="/signup">Signup</Link></li>
          <li><Link className="text-blue-600" href="/login">Login</Link></li>
          <li><Link className="text-blue-600" href="/competitions">Competitions</Link></li>
          <li><Link className="text-blue-600" href="/mailbox">Mailbox</Link></li>
        </ul>
      </div>
    </div>
  )
}
