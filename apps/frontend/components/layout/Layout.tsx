import Nav from './Nav'
export default function Layout({ children }: { children: any }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main className="p-6 max-w-4xl mx-auto">{children}</main>
    </div>
  )
}
