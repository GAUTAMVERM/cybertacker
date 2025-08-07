interface CardProps {
  title: string
  imageUrl: string
  description: string
}

export function FeatureCard({ title, imageUrl, description }: CardProps) {
  return (
    <div className="bg-gray-100 rounded-xl shadow-md overflow-hidden flex flex-col items-center p-4 w-[280px] h-[400px]">
      {/* Title Bar */}
      <div className="bg-green-500 w-full rounded-t-[20px] py-2 px-4">
        <h3 className="text-black text-lg font-medium">{title}</h3>
      </div>

      {/* Image */}
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-[250px] mt-4 object-contain mb-4  "
      />

      {/* Description */}
      <p className="text-center text-sm text-gray-700 mt-4 px-2">
        {description}
      </p>
    </div>
  )
}
