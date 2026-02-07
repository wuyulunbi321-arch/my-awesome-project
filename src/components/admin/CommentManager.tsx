import { useState } from 'react'
import {
  Search,
  Filter,
  Check,
  X,
  Trash2,
  MoreHorizontal,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Comment {
  id: number
  author: string
  email: string
  content: string
  article: string
  status: 'pending' | 'approved' | 'spam'
  date: string
}

const mockComments: Comment[] = [
  {
    id: 1,
    author: '张三',
    email: 'zhang@example.com',
    content: '写得太好了，学到很多！期待更多这样的深度文章。',
    article: 'GPT-5 即将发布：AI 领域的下一个里程碑',
    status: 'approved',
    date: '2024-01-15 14:30',
  },
  {
    id: 2,
    author: '李四',
    email: 'li@example.com',
    content: '请问有完整的代码示例吗？想在自己的项目中实践一下。',
    article: 'React 19 新特性完全指南',
    status: 'pending',
    date: '2024-01-15 12:15',
  },
  {
    id: 3,
    author: '王五',
    email: 'wang@example.com',
    content: '期待更多这样的实战教程，Docker和K8s的结合确实很有价值。',
    article: '使用 Docker 构建微服务架构',
    status: 'approved',
    date: '2024-01-14 18:45',
  },
  {
    id: 4,
    author: 'Spammer',
    email: 'spam@spam.com',
    content: 'Check out this amazing offer! Click here for free...',
    article: 'PostgreSQL 高级查询优化技巧',
    status: 'spam',
    date: '2024-01-14 10:20',
  },
  {
    id: 5,
    author: '赵六',
    email: 'zhao@example.com',
    content: '能否出一期关于前端性能监控的文章？',
    article: '2024 年前端性能优化最佳实践',
    status: 'pending',
    date: '2024-01-13 16:50',
  },
]

const statusConfig = {
  pending: { label: '待审核', class: 'bg-yellow-400/20 text-yellow-400' },
  approved: { label: '已通过', class: 'bg-green-400/20 text-green-400' },
  spam: { label: '垃圾评论', class: 'bg-red-400/20 text-red-400' },
}

export function CommentManager() {
  const [comments, setComments] = useState<Comment[]>(mockComments)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [activeMenu, setActiveMenu] = useState<number | null>(null)

  const filteredComments = comments.filter((comment) => {
    const matchesSearch =
      comment.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comment.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || comment.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleApprove = (id: number) => {
    setComments(comments.map((c) => (c.id === id ? { ...c, status: 'approved' } : c)))
    setActiveMenu(null)
  }

  const handleReject = (id: number) => {
    setComments(comments.map((c) => (c.id === id ? { ...c, status: 'spam' } : c)))
    setActiveMenu(null)
  }

  const handleDelete = (id: number) => {
    if (confirm('确定要删除这条评论吗？')) {
      setComments(comments.filter((c) => c.id !== id))
    }
    setActiveMenu(null)
  }

  const pendingCount = comments.filter((c) => c.status === 'pending').length

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">评论管理</h1>
          <p className="text-muted-foreground mt-1">
            管理用户评论 · {pendingCount > 0 && <span className="text-yellow-400">{pendingCount} 条待审核</span>}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded-xl glass text-center">
          <p className="text-2xl font-bold text-foreground">{comments.length}</p>
          <p className="text-sm text-muted-foreground">总评论</p>
        </div>
        <div className="p-4 rounded-xl glass text-center">
          <p className="text-2xl font-bold text-yellow-400">{pendingCount}</p>
          <p className="text-sm text-muted-foreground">待审核</p>
        </div>
        <div className="p-4 rounded-xl glass text-center">
          <p className="text-2xl font-bold text-green-400">
            {comments.filter((c) => c.status === 'approved').length}
          </p>
          <p className="text-sm text-muted-foreground">已通过</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 flex items-center gap-2 px-4 py-2 rounded-xl glass border border-border">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索评论..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 rounded-xl bg-muted border border-border text-sm text-foreground focus:outline-none focus:border-primary"
          >
            <option value="all">全部状态</option>
            <option value="pending">待审核</option>
            <option value="approved">已通过</option>
            <option value="spam">垃圾评论</option>
          </select>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {filteredComments.map((comment) => (
          <div key={comment.id} className="p-6 rounded-2xl glass-hover">
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-gradient-glow flex items-center justify-center flex-shrink-0">
                <span className="text-white font-medium">{comment.author[0]}</span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center flex-wrap gap-2 mb-2">
                  <span className="font-medium text-foreground">{comment.author}</span>
                  <span className="text-sm text-muted-foreground">{comment.email}</span>
                  <span className={cn('px-2 py-0.5 text-xs rounded-full', statusConfig[comment.status].class)}>
                    {statusConfig[comment.status].label}
                  </span>
                </div>

                <p className="text-foreground mb-3">{comment.content}</p>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-4 h-4" />
                    {comment.article}
                  </span>
                  <span>{comment.date}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                {comment.status === 'pending' && (
                  <>
                    <button
                      className="p-2 rounded-lg bg-green-400/20 text-green-400 hover:bg-green-400/30 transition-colors"
                      onClick={() => handleApprove(comment.id)}
                      title="通过"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      className="p-2 rounded-lg bg-red-400/20 text-red-400 hover:bg-red-400/30 transition-colors"
                      onClick={() => handleReject(comment.id)}
                      title="标记为垃圾"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                )}
                
                <div className="relative">
                  <button
                    className="p-2 rounded-lg hover:bg-muted transition-colors"
                    onClick={() => setActiveMenu(activeMenu === comment.id ? null : comment.id)}
                  >
                    <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                  </button>

                  {activeMenu === comment.id && (
                    <div className="absolute right-0 top-10 w-32 glass rounded-xl border border-border shadow-lg overflow-hidden z-10">
                      {comment.status !== 'approved' && (
                        <button
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm text-green-400 hover:bg-muted"
                          onClick={() => handleApprove(comment.id)}
                        >
                          <Check className="w-4 h-4" />
                          通过
                        </button>
                      )}
                      <button
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-muted"
                        onClick={() => handleDelete(comment.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                        删除
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredComments.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">暂无评论</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filteredComments.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            显示 1-{filteredComments.length} 共 {filteredComments.length} 条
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
      )}
    </div>
  )
}
