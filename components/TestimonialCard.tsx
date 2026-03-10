import { Testimonial } from "@/types/testimonial"
import { Star, Quote, User } from 'lucide-react'

interface TestimonialCardProps {
    testimonial: Testimonial
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const { name, rating, comment, date } = testimonial

  // Render stars based on rating
  const renderStars = () => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-4 h-4 ${
            i <= rating 
              ? 'fill-yellow-400 text-yellow-400' 
              : 'text-gray-300'
          }`}
        />
      )
    }
    return stars
  }

  // Get initials from name
  const getInitials = (name: String) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  // Random color based on name for avatar
  const getAvatarColor = (name: String) => {
    const colors = [
      'bg-blue-500',
      'bg-green-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-red-500'
    ]
    const index = name.length % colors.length
    return colors[index]
  }

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 relative border border-gray-100 hover:border-blue-200">
      {/* Quote Icon */}
      <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Quote className="w-12 h-12 text-blue-600" />
      </div>

      {/* Rating Stars */}
      <div className="flex gap-1 mb-4">
        {renderStars()}
      </div>

      {/* Comment */}
      <p className="text-gray-700 mb-6 line-clamp-3 relative z-10">
        "{comment}"
      </p>

      {/* User Info */}
      <div className="flex items-center gap-3">
        {/* Avatar with initials */}
        <div className={`w-12 h-12 rounded-full ${getAvatarColor(name)} flex items-center justify-center text-white font-semibold text-lg shadow-md group-hover:scale-110 transition-transform`}>
          {getInitials(name)}
        </div>
        
        <div className="flex-1">
          <h4 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
            {name}
          </h4>
          
          {/* Date if available */}
          {date && (
            <p className="text-sm text-gray-500">
              {date}
            </p>
          )}
        </div>
      </div>

      {/* Decorative line */}
      <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-blue-200 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
    </div>
  )
}