import { useState } from 'react'
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit2,
  Trash2,
  Calendar,
  Clock,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Article {
  id: number
  title: string
  category: string
  status: 'published' | 'draft' | 'archived'
  views: number
  comments: number
  date: string
  image: string
}

const mockArticles: Article[] = [
  {
    id: 1,
    title: 'GPT-5 即将发布：AI 领域的下一个里程碑',
    category: '人工智能',
    status: 'published',
    views: 2847,
    comments: 42,
    date: '2024-01-15',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=100&h=100&fit=crop',
  },
  {
    id: 2,
    title: 'React 19 新特性完全指南',
    category: 'Web开发',
    status: 'published',
    views: 1923,
    comments: 28,
    date: '2024-01-12',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&h=100&fit=crop',
  },
  {
    id: 3,
    title: '使用 Docker 构建微服务架构',
    category: '云计算',
    status: 'draft',
    views: 0,
    comments: 0,
    date: '2024-01-10',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=100&h=100&fit=crop',
  },
  {
    id: 4,
    title: '2024 年前端性能优化最佳实践',
    category: 'Web开发',
    status: 'published',
    views: 1102,
    comments: 15,
    date: '2024-01-08',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop',
  },
  {
    id: 5,
    title: 'PostgreSQL 高级查询优化技巧',
    category: '数据库',
    status: 'published',
    views: 876,
    comments: 12,
    date: '2024-01-05',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=100&h=100&fit=crop',
  },
  {
    id: 6,
    title: 'Kubernetes 入门到精通',
    category: '云计算',
    status: 'archived',
    views: 2341,
    comments: 38,
    date: '2024-01-02',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=100&h=100&fit=crop',
  },
]

const statusConfig = {
  published: { label: '已发布', class: 'bg-green-400/20 text-green-400' },
  draft: { label: '草稿', class: 'bg-yellow-400/20 text-yellow-400' },
  archived: { label: '已归档', class: 'bg-muted text-muted-foreground' },
}

export function ArticleManager() {
  const [articles, setArticles] = useState<Article[]>(mockArticles)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [showEditor, setShowEditor] = useState(false)
  const [editingArticle, setEditingArticle] = useState<Article | null>(null)
  const [activeMenu, setActiveMenu] = useState<number | null>(null)

  const filteredArticles = articles.filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || article.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleDelete = (id: number) => {
    if (confirm('确定要删除这篇文章吗？')) {
      setArticles(articles.filter((a) => a.id !== id))
    }
    setActiveMenu(null)
  }

  const handleEdit = (article: Article) => {
    setEditingArticle(article)
    setShowEditor(true)
    setActiveMenu(null)
  }

  if (showEditor) {
    return (
      <ArticleEditor
        article={editingArticle}
        onClose={() => {
          setShowEditor(false)
          setEditingArticle(null)
        }}
        onSave={(data) => {
          if (editingArticle) {
            setArticles(articles.map((a) => (a.id === editingArticle.id ? { ...a, ...data } : a)))
          } else {
            setArticles([
              {
                id: Date.now(),
                ...data,
                views: 0,
                comments: 0,
                date: new Date().toISOString().split('T')[0],
                image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=100&h=100&fit=crop',
              } as Article,
              ...articles,
            ])
          }
          setShowEditor(false)
          setEditingArticle(null)
        }}
      />
    )
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">文章管理</h1>
          <p className="text-muted-foreground mt-1">管理您的所有博客文章</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowEditor(true)}
        >
          <Plus className="w-4 h-4" />
          新建文章
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 flex items-center gap-2 px-4 py-2 rounded-xl glass border border-border">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索文章..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 rounded-xl bg-muted border border-border text-sm text-foreground focus:outline-none focus:border-primary"
          >
            <option value="all">全部状态</option>
            <option value="published">已发布</option>
            <option value="draft">草稿</option>
            <option value="archived">已归档</option>
          </select>
        </div>
      </div>

      {/* Articles Table */}
      <div className="rounded-2xl glass overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">文章</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground hidden md:table-cell">分类</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground hidden lg:table-cell">数据</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">状态</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-muted-foreground">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredArticles.map((article) => (
                <tr key={article.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-12 h-12 rounded-lg object-cover hidden sm:block"
                      />
                      <div>
                        <h3 className="text-sm font-medium text-foreground line-clamp-1">{article.title}</h3>
                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {article.date}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className="tag">{article.category}</span>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {article.views}
                      </span>
                      <span>{article.comments} 评论</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn('px-2 py-1 text-xs rounded-full', statusConfig[article.status].class)}>
                      {statusConfig[article.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="relative">
                      <button
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                        onClick={() => setActiveMenu(activeMenu === article.id ? null : article.id)}
                      >
                        <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                      </button>

                      {activeMenu === article.id && (
                        <div className="absolute right-0 top-10 w-40 glass rounded-xl border border-border shadow-lg overflow-hidden z-10">
                          <button
                            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted"
                            onClick={() => handleEdit(article)}
                          >
                            <Edit2 className="w-4 h-4" />
                            编辑
                          </button>
                          <button
                            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-muted"
                            onClick={() => handleDelete(article.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                            删除
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            显示 1-{filteredArticles.length} 共 {filteredArticles.length} 条
          </p>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-muted transition-colors disabled:opacity-50" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="px-3 py-1 rounded-lg bg-primary text-primary-foreground text-sm">1</button>
            <button className="p-2 rounded-lg hover:bg-muted transition-colors disabled:opacity-50" disabled>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

interface ArticleEditorProps {
  article: Article | null
  onClose: () => void
  onSave: (data: Partial<Article>) => void
}

function ArticleEditor({ article, onClose, onSave }: ArticleEditorProps) {
  const [title, setTitle] = useState(article?.title || '')
  const [category, setCategory] = useState(article?.category || '人工智能')
  const [status, setStatus] = useState<Article['status']>(article?.status || 'draft')
  const [content, setContent] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ title, category, status })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {article ? '编辑文章' : '新建文章'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {article ? '修改文章内容和设置' : '创建一篇新的博客文章'}
          </p>
        </div>
        <button
          className="btn btn-secondary"
          onClick={onClose}
        >
          取消
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title */}
          <div className="p-6 rounded-2xl glass">
            <label className="block text-sm font-medium text-foreground mb-2">文章标题</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="输入文章标题..."
              className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              required
            />
          </div>

          {/* Content */}
          <div className="p-6 rounded-2xl glass">
            <label className="block text-sm font-medium text-foreground mb-2">文章内容</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="开始写作..."
              rows={16}
              className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none font-mono"
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Publish Settings */}
          <div className="p-6 rounded-2xl glass">
            <h2 className="text-lg font-semibold text-foreground mb-4">发布设置</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">状态</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as Article['status'])}
                  className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary"
                >
                  <option value="draft">草稿</option>
                  <option value="published">发布</option>
                  <option value="archived">归档</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">分类</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary"
                >
                  <option>人工智能</option>
                  <option>Web开发</option>
                  <option>云计算</option>
                  <option>移动开发</option>
                  <option>数据库</option>
                  <option>网络安全</option>
                </select>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="p-6 rounded-2xl glass">
            <h2 className="text-lg font-semibold text-foreground mb-4">封面图片</h2>
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-muted flex items-center justify-center">
                <Plus className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">点击上传图片</p>
              <p className="text-xs text-muted-foreground mt-1">支持 JPG, PNG, WebP</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button type="button" className="btn btn-secondary flex-1" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="btn btn-primary flex-1">
              {status === 'published' ? '发布' : '保存'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
