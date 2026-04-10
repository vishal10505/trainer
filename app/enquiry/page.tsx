export default function Enquiry() {
  return (
    <section className="py-24 max-w-3xl mx-auto px-6">
      <h1 className="font-serif text-3xl mb-6">Start Your Design Journey</h1>
      <form className="grid gap-4">
        <input placeholder="Name" className="border p-3" />
        <input placeholder="Phone" className="border p-3" />
        <textarea placeholder="Message" className="border p-3" />
        <button className="bg-[#D4AF37] text-white p-3">Submit</button>
      </form>
    </section>
  )
}
