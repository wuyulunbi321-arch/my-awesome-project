import {
  TrendingUp,
  TrendingDown,
  Eye,
  FileText,
  MessageSquare,
  Users,
  ArrowUpRight,
  MoreHorizontal,
} from 'lucide-react'

const stats = [
  {
    name: '总浏览量',
    value: '52,847',
    change: '+12.5%',
    trend: 'up',
    icon: Eye,
    color: 'text-primary',
    bgColor: 'bg-primary/20',
  },
  {
    name: '文章数量',
    value: '128',
    change: '+3',
    trend: 'up',
    icon: FileText,
    color: 'text-secondary',
    bgColor: 'bg-secondary/20',
  },
  {
    name: '评论数量',
    value: '1,429',
    change: '+28',
    trend: 'up',
    icon: MessageSquare,
    color: 'text-accent',
    bgColor: 'bg-accent/20',
  },
  {
    name: '订阅用户',
    value: '3,842',
    change: '-2.1%',
    trend: 'down',
    icon: Users,
    color: 'text-primary',
    bgColor: 'bg-primary/20',
  },
]

const recentArticles = [
  { title: 'GPT-5 即将发布：AI 领域的下一个里程碑', views: 2847, status: '已发布', date: '2024-01-15' },
  { title: 'React 19 新特性完全指南', views: 1923, status: '已发布', date: '2024-01-12' },
  { title: '使用 Docker 构建微服务架构', views: 1456, status: '草稿', date: '2024-01-10' },
  { title: '2024 年前端性能优化最佳实践', views: 1102, status: '已发布', date: '2024-01-08' },
]

const recentComments = [
  { user: '张三', content: '写得太好了，学到很多！', article: 'GPT-5 即将发布', time: '10 分钟前' },
  { user: '李四', content: '请问有完整的代码示例吗？', article: 'React 19 新特性', time: '30 分钟前' },
  { user: '王五', content: '期待更多这样的深度文章', article: 'Docker 微服务', time: '1 小时前' },
]

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">仪表盘</h1>
        <p className="text-muted-foreground mt-1">欢迎回来，这是您的博客数据概览</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.name} className="p-6 rounded-2xl glass-hover">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className={`flex items-center gap-1 text-sm ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {stat.change}
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{stat.name}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Traffic Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl glass">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground">访问趋势</h2>
            <select className="px-3 py-1.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:border-primary">
              <option>最近7天</option>
              <option>最近30天</option>
              <option>最近90天</option>
            </select>
          </div>
          
          {/* Simple Chart Visualization */}
          <div className="h-64 flex items-end justify-between gap-2 px-4">
            {[65, 45, 75, 50, 85, 60, 90].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-primary/60 to-primary rounded-t-lg transition-all duration-300 hover:from-primary/80 hover:to-primary"
                  style={{ height: `${height}%` }}
                />
                <span className="text-xs text-muted-foreground">
                  {['周一', '周二', '周三', '周四', '周五', '周六', '周日'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Distribution */}
        <div className="p-6 rounded-2xl glass">
          <h2 className="text-lg font-semibold text-foreground mb-6">分类分布</h2>
          <div className="space-y-4">
            {[
              { name: '人工智能', value: 35, color: 'bg-primary' },
              { name: 'Web开发', value: 28, color: 'bg-secondary' },
              { name: '云计算', value: 20, color: 'bg-accent' },
              { name: '其他', value: 17, color: 'bg-muted-foreground' },
            ].map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-foreground">{item.name}</span>
                  <span className="text-sm text-muted-foreground">{item.value}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all duration-500`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Articles */}
        <div className="rounded-2xl glass overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">最近文章</h2>
            <button className="text-sm text-primary hover:underline flex items-center gap-1">
              查看全部
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="divide-y divide-border">
            {recentArticles.map((article, i) => (
              <div key={i} className="px-6 py-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-foreground truncate">{article.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-muted-foreground">{article.date}</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {article.views}
                      </span>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    article.status === '已发布' 
                      ? 'bg-green-400/20 text-green-400' 
                      : 'bg-yellow-400/20 text-yellow-400'
                  }`}>
                    {article.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Comments */}
        <div className="rounded-2xl glass overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">最近评论</h2>
            <button className="text-sm text-primary hover:underline flex items-center gap-1">
              查看全部
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="divide-y divide-border">
            {recentComments.map((comment, i) => (
              <div key={i} className="px-6 py-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-glow flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-medium">{comment.user[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{comment.user}</span>
                      <span className="text-xs text-muted-foreground">{comment.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 truncate">{comment.content}</p>
                    <p className="text-xs text-primary mt-1">在《{comment.article}》</p>
                  </div>
                  <button className="p-1 hover:bg-muted rounded">
                    <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
