import { Brain, Code, Cloud, Smartphone, Database, Shield, Cpu, Globe, Lock, Zap, Terminal, Layers } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useData } from '@/lib/DataContext'

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Code,
  Cloud,
  Smartphone,
  Database,
  Shield,
  Cpu,
  Globe,
  Lock,
  Zap,
  Terminal,
  Layers,
}

export function Categories() {
  const { categories } = useData()

  return (
    <section id="categories" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">探索</span>
            <span className="gradient-text"> 技术领域</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            从前端到后端，从AI到云原生，涵盖你需要的一切技术内容
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => {
            const IconComponent = iconMap[category.icon] || Code
            return (
              <a
                key={category.id}
                href={`#/category/${category.slug}`}
                className="group p-6 rounded-2xl glass-hover text-center"
              >
                <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-muted flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${category.color}`}>
                  <IconComponent className="w-7 h-7" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground">{category.articleCount} 篇文章</p>
              </a>
            )
          })}
        </div>

        {categories.length === 0 && (
          <div className="text-center py-12">
            <Layers className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">暂无分类</p>
          </div>
        )}
      </div>
    </section>
  )
}
