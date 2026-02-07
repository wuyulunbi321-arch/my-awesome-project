import { ArrowLeft, Calendar, Clock, User, Share2, Bookmark, ThumbsUp, MessageSquare } from 'lucide-react'

interface ArticleDetailProps {
  article: {
    id: number
    title: string
    excerpt: string
    content: string
    date: string
    readTime: string
    category: string
    image: string
    author: string
    views: number
  }
  onBack: () => void
}

export function ArticleDetail({ article, onBack }: ArticleDetailProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Background */}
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
              <span className="hidden sm:inline">返回</span>
            </button>

            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-muted transition-colors" title="分享">
                <Share2 className="w-5 h-5 text-muted-foreground" />
              </button>
              <button className="p-2 rounded-lg hover:bg-muted transition-colors" title="收藏">
                <Bookmark className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="relative h-[50vh] min-h-[400px] pt-16">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      {/* Content */}
      <main className="relative -mt-32 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Article Header */}
          <div className="mb-8">
            <span className="tag mb-4">{article.category}</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gradient-glow flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{article.author}</p>
                  <p className="text-xs text-muted-foreground">作者</p>
                </div>
              </div>
              <span className="w-px h-8 bg-border" />
              <span className="flex items-center gap-1.5 text-sm">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
              <span className="flex items-center gap-1.5 text-sm">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </span>
            </div>
          </div>

          {/* Article Body */}
          <article className="p-8 rounded-2xl glass mb-8">
            <div className="prose prose-invert prose-lg max-w-none">
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                {article.excerpt}
              </p>

              <div 
                className="text-foreground leading-relaxed space-y-6"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>
          </article>

          {/* Actions */}
          <div className="flex items-center justify-between p-6 rounded-2xl glass mb-8">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/20 text-primary hover:bg-primary/30 transition-colors">
                <ThumbsUp className="w-5 h-5" />
                <span>点赞</span>
                <span className="text-sm opacity-70">128</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors text-muted-foreground">
                <MessageSquare className="w-5 h-5" />
                <span>评论</span>
                <span className="text-sm opacity-70">42</span>
              </button>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors text-muted-foreground">
              <Share2 className="w-5 h-5" />
              <span className="hidden sm:inline">分享</span>
            </button>
          </div>

          {/* Comments Section */}
          <div className="p-8 rounded-2xl glass mb-8">
            <h2 className="text-xl font-bold text-foreground mb-6">评论 (42)</h2>

            {/* Comment Input */}
            <div className="mb-8">
              <textarea
                placeholder="写下你的想法..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none mb-3"
              />
              <div className="flex justify-end">
                <button className="btn btn-primary text-sm">发表评论</button>
              </div>
            </div>

            {/* Comments List */}
            <div className="space-y-6">
              {[
                { name: '张三', time: '2小时前', content: '写得太好了，学到很多！期待更多这样的深度文章。' },
                { name: '李四', time: '5小时前', content: '请问有完整的代码示例吗？想在自己的项目中实践一下。' },
                { name: '王五', time: '1天前', content: '非常详细的分析，感谢分享！已收藏。' },
              ].map((comment, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-glow flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-medium">{comment.name[0]}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-foreground">{comment.name}</span>
                      <span className="text-sm text-muted-foreground">{comment.time}</span>
                    </div>
                    <p className="text-muted-foreground">{comment.content}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <button className="text-sm text-muted-foreground hover:text-primary transition-colors">回复</button>
                      <button className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                        <ThumbsUp className="w-3 h-3" /> 12
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Back Button */}
          <div className="text-center pb-12">
            <button
              onClick={onBack}
              className="btn btn-secondary"
            >
              <ArrowLeft className="w-4 h-4" />
              返回文章列表
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
