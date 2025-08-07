// components/BreachCTA.tsx
export default function BreachCTA() {
  return (
    <section className="text-center py-12 bg-white">
      <h2 className="text-2xl font-semibold mb-6">Experiencing a Breach?</h2>

      <div className="flex justify-center gap-8">
        <button className="bg-green-500 text-white font-semibold py-2 px-6 rounded-full shadow-md hover:bg-green-600 transition">
          Get Started
        </button>
        <button className="bg-white text-black font-semibold py-2 px-6 rounded-full shadow-md hover:shadow-lg transition">
          Contact Us
        </button>
      </div>
    </section>
  );
}
