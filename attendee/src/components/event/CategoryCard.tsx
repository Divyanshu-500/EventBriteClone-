import React from 'react';
import { Link } from 'react-router-dom';
import {
  Music, Moon, Palette, Calendar, Heart, Gamepad2, Briefcase, UtensilsCrossed,
  Theater, Dumbbell, GraduationCap, Plane, Camera, Code
} from 'lucide-react';

interface CategoryCardProps {
  name: string;
  slug: string;
  icon: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Music,
  Moon,
  Theater,
  Calendar,
  Heart,
  Palette,
  Briefcase,
  UtensilsCrossed,
  Dumbbell,
  GraduationCap,
  Plane,
  Camera,
  Code,
  Gamepad2,
};

const CategoryCard: React.FC<CategoryCardProps> = ({ name, slug, icon }) => {
  const IconComponent = iconMap[icon] || Briefcase;

  return (
    <Link
      to={`/search?category=${slug}`}
      className="flex flex-col items-center gap-2 group cursor-pointer"
    >
      <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-gray-200 flex items-center justify-center group-hover:border-[#d1410c] group-hover:bg-orange-50 transition-all duration-200 bg-white">
        <IconComponent className="w-6 h-6 text-gray-700 group-hover:text-[#d1410c] transition-colors" />
      </div>
      <span className="text-xs text-center text-gray-700 font-medium leading-tight max-w-[72px] group-hover:text-[#d1410c] transition-colors">
        {name}
      </span>
    </Link>
  );
};

export default CategoryCard;
