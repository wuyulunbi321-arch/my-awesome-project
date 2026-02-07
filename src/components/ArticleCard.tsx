import { Calendar, Clock, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ArticleCardProps {
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
  image: string
  featured?: boolean
  onClick?: () => void
}

export function ArticleCard({ title, excerpt, date, readTime, category, image, featured, onClick }: ArticleCardProps) {
  return (
    <article
      onClick={onClick}
      className={cn(
        'group relative rounded-2xl overflow-hidden glass-hover cursor-pointer',
        featured ? 'md:col-span-2 md:row-span-2' : ''
      )}
    >
      {/* Image */}
      <div className={cn(
        'relative overflow-hidden',
        featured ? 'h-64 md:h-full md:absolute md:inset-0' : 'h-48'
      )}>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
      </div>

      {/* Content */}
      <div className={cn(
        'relative p-6',
        featured ? 'md:absolute md:bottom-0 md:left-0 md:right-0 md:p-8' : ''
      )}>
        {/* Category Tag */}
        <span className="tag mb-4">{category}</span>

        {/* Title */}
        <h3 className={cn(
          'font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2',
          featured ? 'text-2xl md:text-3xl' : 'text-xl'
        )}>
          {title}
        </h3>

        {/* Excerpt */}
        <p className={cn(
          'text-muted-foreground mb-4 line-clamp-2',
          featured ? 'text-base md:line-clamp-3' : 'text-sm'
        )}>
          {excerpt}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {readTime}
            </span>
          </div>
          
          {/* Read More Arrow */}
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
            <ArrowUpRight className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
          </div>
        </div>
      </div>
    </article>
  )
}
