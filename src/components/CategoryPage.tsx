import { ArrowLeft, Calendar, Clock, ArrowUpRight } from 'lucide-react'
import { Brain, Code, Cloud, Smartphone, Database, Shield, Cpu, Globe, Lock, Zap, Terminal, Layers } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useData, type Category } from '@/lib/DataContext'

const iconMap: Record<string, LucideIcon> = {
  Brain, Code, Cloud, Smartphone, Database, Shield, Cpu, Globe, Lock, Zap, Terminal, Layers,
}

interface Article {
  id: number
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
  image: string
}

interface CategoryPageProps {
  slug: string
  articles: Article[]
  onBack: () => void
  onArticleClick: (id: number) => void
}

export function CategoryPage({ slug, articles, onBack, onArticleClick }: CategoryPageProps) {
  const { categories } = useData()
  
  const category = categories.find(c => c.slug === slug)
  const filteredArticles = articles.filter(a => {
    // Match by category name
    if (category) {
      return a.category === category.name
    }
    return false
  })

  const IconComponent = category ? (iconMap[category.icon] || Code) : Code

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-noise" />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">返回首页</span>
            </button>
            <a href="#/admin" className="btn btn-secondary text-sm">
              管理后台
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-12 relative">
        <div className="absolute inset-0 bg-gradient-hero opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            {category && (
              <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-muted flex items-center justify-center ${category.color}`}>
                <IconComponent className="w-10 h-10" />
              </div>
            )}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">{category?.name || '分类'}</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              共 {filteredArticles.length} 篇文章
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  onClick={() => onArticleClick(article.id)}
                  className="group rounded-2xl overflow-hidden glass-hover cursor-pointer"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  </div>
                  <div className="p-6">
                    <span className="tag mb-4">{article.category}</span>
                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          {article.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          {article.readTime}
                        </span>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                        <ArrowUpRight className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Layers className="w-16 h-16 mx-auto text-muted-foreground mb-6" />
              <h2 className="text-xl font-semibold text-foreground mb-2">暂无文章</h2>
              <p className="text-muted-foreground mb-6">该分类下还没有文章</p>
              <button onClick={onBack} className="btn btn-primary">
                返回首页
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Other Categories */}
      <section className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">浏览其他分类</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {categories
              .filter(c => c.slug !== slug)
              .map((cat) => {
                const CatIcon = iconMap[cat.icon] || Code
                return (
                  <a
                    key={cat.id}
                    href={`#/category/${cat.slug}`}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl glass-hover"
                  >
                    <CatIcon className={`w-4 h-4 ${cat.color}`} />
                    <span className="text-foreground">{cat.name}</span>
                    <span className="text-xs text-muted-foreground">({cat.articleCount})</span>
                  </a>
                )
              })}
          </div>
        </div>
      </section>
    </div>
  )
}
