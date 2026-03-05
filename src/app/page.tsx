import Link from "next/link";

export default function Home() {
  return (
    <main className="space-y-10">
      <section className="rounded-2xl border p-8">
        <h1 className="text-3xl font-bold">Boat Trips</h1>

        <p className="mt-3 max-w-2xl text-gray-700">
          Explore the coastline with unforgettable boat tours,
          swimming stops, and sunset cruises.
        </p>

        <div className="mt-6 flex gap-3">
          <Link
            href="/trips"
            className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white"
          >
            View Trips
          </Link>

          <Link
            href="/contact"
            className="rounded-xl border px-4 py-2 text-sm font-medium"
          >
            Contact
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Local Guides", text: "Experienced skippers and safe routes." },
          { title: "Perfect for Groups", text: "Friends, couples and families welcome." },
          { title: "Flexible Tours", text: "Morning, afternoon and sunset trips." },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border p-6">
            <h2 className="font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm text-gray-700">{item.text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}