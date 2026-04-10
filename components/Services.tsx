export default function Services() {
  const items = ['Architecture', 'Interiors', 'Turnkey', '3D Visualization']

  return (
    <section className="py-24 max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
      {items.map((item, i) => (
        <div key={i} className="fade-up">
          <h3 className="font-serif text-xl mb-2">{item}</h3>
        </div>
      ))}
    </section>
  )
}
