import { useState } from 'react'
import {
  Plus,
  Edit2,
  Trash2,
  MoreHorizontal,
  Brain,
  Code,
  Cloud,
  Smartphone,
  Database,
  Shield,
  X,
  Cpu,
  Globe,
  Lock,
  Zap,
  Terminal,
  Layers,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useData, type Category } from '@/lib/DataContext'

export const iconMap: Record<string, LucideIcon> = {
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

const colorOptions = [
  { value: 'text-primary', label: '紫色' },
  { value: 'text-secondary', label: '青色' },
  { value: 'text-accent', label: '粉色' },
]

export function CategoryManager() {
  const { categories, addCategory, updateCategory, deleteCategory } = useData()
  const [showModal, setShowModal] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [activeMenu, setActiveMenu] = useState<number | null>(null)

  const handleDelete = (id: number) => {
    if (confirm('确定要删除这个分类吗？')) {
      deleteCategory(id)
    }
    setActiveMenu(null)
  }

  const handleEdit = (category: Category) => {
    setEditingCategory(category)
    setShowModal(true)
    setActiveMenu(null)
  }

  const handleSave = (data: Partial<Category>) => {
    if (editingCategory) {
      updateCategory(editingCategory.id, data)
    } else {
      addCategory({
        name: data.name || '',
        slug: data.slug || '',
        icon: data.icon || 'Code',
        color: data.color || 'text-primary',
      })
    }
    setShowModal(false)
    setEditingCategory(null)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">分类管理</h1>
          <p className="text-muted-foreground mt-1">管理博客文章分类（共 {categories.length} 个分类）</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          <Plus className="w-4 h-4" />
          新建分类
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => {
          const IconComponent = iconMap[category.icon] || Code
          return (
            <div key={category.id} className="p-6 rounded-2xl glass-hover group">
              <div className="flex items-start justify-between">
                <div className={`w-14 h-14 rounded-2xl bg-muted flex items-center justify-center ${category.color}`}>
                  <IconComponent className="w-7 h-7" />
                </div>
                <div className="relative">
                  <button
                    className="p-2 rounded-lg hover:bg-muted transition-colors opacity-0 group-hover:opacity-100"
                    onClick={() => setActiveMenu(activeMenu === category.id ? null : category.id)}
                  >
                    <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                  </button>

                  {activeMenu === category.id && (
                    <div className="absolute right-0 top-10 w-32 glass rounded-xl border border-border shadow-lg overflow-hidden z-10">
                      <button
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted"
                        onClick={() => handleEdit(category)}
                      >
                        <Edit2 className="w-4 h-4" />
                        编辑
                      </button>
                      <button
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-muted"
                        onClick={() => handleDelete(category.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                        删除
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mt-4">{category.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">/{category.slug}</p>
              <p className="text-sm text-muted-foreground mt-3">{category.articleCount} 篇文章</p>
            </div>
          )
        })}
      </div>

      {categories.length === 0 && (
        <div className="text-center py-12">
          <Layers className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">暂无分类，点击上方按钮创建</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <CategoryModal
          category={editingCategory}
          onClose={() => {
            setShowModal(false)
            setEditingCategory(null)
          }}
          onSave={handleSave}
        />
      )}
    </div>
  )
}

interface CategoryModalProps {
  category: Category | null
  onClose: () => void
  onSave: (data: Partial<Category>) => void
}

function CategoryModal({ category, onClose, onSave }: CategoryModalProps) {
  const [name, setName] = useState(category?.name || '')
  const [slug, setSlug] = useState(category?.slug || '')
  const [icon, setIcon] = useState(category?.icon || 'Code')
  const [color, setColor] = useState(category?.color || 'text-primary')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ name, slug, icon, color })
  }

  // Auto-generate slug from name
  const handleNameChange = (value: string) => {
    setName(value)
    if (!category) {
      // Only auto-generate for new categories
      const generatedSlug = value
        .toLowerCase()
        .replace(/[^a-z0-9\u4e00-\u9fa5]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
      setSlug(generatedSlug)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-md glass rounded-2xl border border-border shadow-lg">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">
            {category ? '编辑分类' : '新建分类'}
          </h2>
          <button className="p-1 hover:bg-muted rounded-lg transition-colors" onClick={onClose}>
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">分类名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="例如：人工智能"
              className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">URL 别名</label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="例如：ai"
              className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">颜色</label>
            <div className="flex gap-2">
              {colorOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setColor(opt.value)}
                  className={`flex-1 px-3 py-2 rounded-xl border text-sm transition-colors ${
                    color === opt.value
                      ? 'bg-primary/20 border-primary text-primary'
                      : 'bg-muted border-border text-muted-foreground hover:border-primary/50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">图标</label>
            <div className="grid grid-cols-6 gap-2">
              {Object.keys(iconMap).map((key) => {
                const IconComponent = iconMap[key]
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setIcon(key)}
                    className={`p-3 rounded-xl border transition-colors ${
                      icon === key
                        ? 'bg-primary/20 border-primary text-primary'
                        : 'bg-muted border-border text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    <IconComponent className="w-5 h-5 mx-auto" />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" className="btn btn-secondary flex-1" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="btn btn-primary flex-1">
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
