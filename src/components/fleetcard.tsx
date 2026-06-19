import Image from 'next/image'

interface Props {
  name: string
  image: string
  description: string
}

export default function FleetCard({
  name,
  image,
  description,
}: Props) {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-zinc-900 border border-white/10">

      <div className="relative h-[300px] overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition duration-700"
        />
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-white">
          {name}
        </h3>

        <p className="text-gray-400 mt-2">
          {description}
        </p>
      </div>

    </div>
  )
}