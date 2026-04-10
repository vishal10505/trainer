export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full flex justify-between p-6">
      <div className="font-serif">Novelty Spaces</div>
      <div className="flex gap-6">
        <a href="/about">About</a>
        <a href="/portfolio">Portfolio</a>
        <a href="/enquiry">Enquiry</a>
      </div>
    </nav>
  )
}
