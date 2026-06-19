import FleetCard from './fleetcard'
import { fleetData } from '@/data/fleet'

export default function FleetShowcase() {
  return (
    <section className="py-32 bg-black">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-16">
          Our Equipment Fleet
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {fleetData.map((item) => (
            <FleetCard
              key={item.name}
              {...item}
            />
          ))}

        </div>

      </div>

    </section>
  )
}