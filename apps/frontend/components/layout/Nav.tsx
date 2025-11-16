import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Nav() {
  const logout = () => { localStorage.removeItem('token'); window.location.href = '/login' }
  return (
    <nav className="w-full border-b bg-white p-4 flex justify-between items-center">
      <Link href="/competitions" className="text-xl font-bold">MiniCompete</Link>
      <div className="flex gap-3">
        <Link href="/competitions"><Button variant="ghost">Competitions</Button></Link>
        <Link href="/mailbox"><Button variant="ghost">Mailbox</Button></Link>
        <Button onClick={logout} variant="destructive">Logout</Button>
      </div>
    </nav>
  )
}
