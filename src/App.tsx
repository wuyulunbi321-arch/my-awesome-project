import { useState, useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { ArticleCard } from '@/components/ArticleCard'
import { Categories } from '@/components/Categories'
import { About } from '@/components/About'
import { Footer } from '@/components/Footer'
import { ArticleDetail } from '@/components/ArticleDetail'
import { CategoryPage } from '@/components/CategoryPage'
import { AdminPage } from '@/components/admin/AdminPage'

export const articles = [
  {
    id: 1,
    title: 'GPT-5 即将发布：AI 领域的下一个里程碑',
    excerpt: '深入分析下一代大语言模型的技术突破，以及它将如何改变我们与人工智能交互的方式。从多模态能力到推理增强，让我们一起展望AI的未来。',
    content: `
      <h2>引言</h2>
      <p>人工智能领域正在经历前所未有的变革。随着GPT-4的成功，OpenAI正在紧锣密鼓地开发下一代模型——GPT-5。这款新模型预计将在多个维度上实现突破性进展。</p>
      
      <h2>多模态能力的飞跃</h2>
      <p>GPT-5预计将具备更强大的多模态处理能力，能够无缝整合文本、图像、音频和视频输入。这意味着用户可以通过更自然的方式与AI进行交互，无论是描述一张图片、分析一段视频，还是理解复杂的音频内容。</p>
      
      <h2>推理能力的增强</h2>
      <p>新模型在逻辑推理和问题解决方面将有显著提升。通过改进的训练方法和更大规模的参数，GPT-5能够处理更复杂的推理任务，包括数学证明、代码调试和科学分析。</p>
      
      <h2>对开发者的影响</h2>
      <p>对于开发者而言，GPT-5的发布意味着更多的可能性。新的API将提供更精细的控制选项，允许开发者根据具体需求调整模型行为。此外，改进的上下文理解能力将使构建复杂应用变得更加容易。</p>
      
      <h2>结语</h2>
      <p>GPT-5的到来标志着AI技术的又一次重大飞跃。无论你是AI研究者、软件开发者，还是普通用户，这都是一个值得期待的时刻。让我们一起见证AI的未来。</p>
    `,
    date: '2024-01-15',
    readTime: '8 分钟',
    category: '人工智能',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
    featured: true,
    author: 'TechBlogger',
    views: 2847,
  },
  {
    id: 2,
    title: 'React 19 新特性完全指南',
    excerpt: '探索 React 19 带来的革命性更新，包括全新的编译器、Actions API 等核心改进。',
    content: `
      <h2>React 19 概述</h2>
      <p>React 19 是 React 团队历时多年开发的重大版本更新。这个版本引入了多项革命性的新特性，将从根本上改变我们编写 React 应用的方式。</p>
      
      <h2>React Compiler</h2>
      <p>最令人期待的新特性是 React Compiler。这个编译器能够自动优化你的代码，消除不必要的重新渲染，而无需手动使用 useMemo 和 useCallback。这意味着更简洁的代码和更好的性能。</p>
      
      <h2>Actions API</h2>
      <p>Actions 是处理表单和数据变更的新方式。它简化了异步操作的处理，自动管理 pending 状态，并提供了更好的错误处理机制。</p>
      
      <h2>use() Hook</h2>
      <p>新的 use() hook 允许你在组件中直接读取 Promise 和 Context。这为数据获取和状态管理提供了更灵活的选择。</p>
      
      <h2>升级指南</h2>
      <p>升级到 React 19 相对简单，大多数应用可以直接升级而无需修改代码。但建议在升级前仔细阅读官方迁移指南，确保应用的兼容性。</p>
    `,
    date: '2024-01-12',
    readTime: '6 分钟',
    category: 'Web开发',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop',
    author: 'TechBlogger',
    views: 1923,
  },
  {
    id: 3,
    title: '使用 Docker 构建微服务架构',
    excerpt: '从零开始学习如何使用 Docker 和 Kubernetes 构建可扩展的微服务系统。',
    content: `
      <h2>为什么选择微服务？</h2>
      <p>微服务架构已经成为构建大型分布式系统的标准方法。它允许团队独立开发、部署和扩展各个服务，提高了开发效率和系统可靠性。</p>
      
      <h2>Docker 基础</h2>
      <p>Docker 是容器化的事实标准。通过 Docker，你可以将应用及其所有依赖打包成一个轻量级、可移植的容器。这确保了应用在任何环境中都能一致运行。</p>
      
      <h2>构建第一个微服务</h2>
      <p>我们将创建一个简单的用户服务作为示例。首先，编写 Dockerfile 定义容器镜像，然后使用 docker-compose 编排多个服务。</p>
      
      <h2>服务间通信</h2>
      <p>微服务之间的通信是架构设计的关键。我们将介绍 REST API、gRPC 和消息队列等常见通信模式，以及它们各自的适用场景。</p>
      
      <h2>部署到 Kubernetes</h2>
      <p>Kubernetes 是容器编排的首选平台。我们将学习如何编写 Deployment 和 Service 配置，实现服务的自动扩展和负载均衡。</p>
    `,
    date: '2024-01-10',
    readTime: '12 分钟',
    category: '云计算',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=600&h=400&fit=crop',
    author: 'TechBlogger',
    views: 1456,
  },
  {
    id: 4,
    title: '2024 年前端性能优化最佳实践',
    excerpt: '全面的性能优化策略，从代码分割到资源加载，助你打造极速用户体验。',
    content: `
      <h2>性能为何重要</h2>
      <p>网站性能直接影响用户体验和业务指标。研究表明，页面加载时间每增加一秒，转化率就会下降7%。因此，性能优化是每个前端开发者的必修课。</p>
      
      <h2>Core Web Vitals</h2>
      <p>Google 的 Core Web Vitals 是衡量网页性能的关键指标。包括 LCP（最大内容绘制）、FID（首次输入延迟）和 CLS（累积布局偏移）。优化这些指标对 SEO 和用户体验都至关重要。</p>
      
      <h2>代码分割策略</h2>
      <p>通过代码分割，你可以将应用拆分成更小的块，只在需要时加载。React.lazy 和动态 import 是实现代码分割的主要工具。</p>
      
      <h2>图片优化</h2>
      <p>图片通常是网页中最大的资源。使用现代格式如 WebP 和 AVIF，实现懒加载，以及响应式图片可以显著减少页面体积。</p>
      
      <h2>缓存策略</h2>
      <p>合理的缓存策略可以大幅提升重复访问的性能。我们将介绍 Service Worker、HTTP 缓存头和应用级缓存的最佳实践。</p>
    `,
    date: '2024-01-08',
    readTime: '10 分钟',
    category: 'Web开发',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    author: 'TechBlogger',
    views: 1102,
  },
  {
    id: 5,
    title: 'PostgreSQL 高级查询优化技巧',
    excerpt: '深入理解查询执行计划，掌握索引策略，让你的数据库查询性能飞升。',
    content: `
      <h2>理解查询执行计划</h2>
      <p>EXPLAIN ANALYZE 是 PostgreSQL 中最强大的性能分析工具。它展示了查询的执行计划和实际执行时间，帮助你识别性能瓶颈。</p>
      
      <h2>索引类型与选择</h2>
      <p>PostgreSQL 提供了多种索引类型：B-tree、Hash、GiST、SP-GiST、GIN 和 BRIN。了解每种索引的特点和适用场景，是优化查询的关键。</p>
      
      <h2>查询重写技巧</h2>
      <p>有时候，简单地重写查询就能带来显著的性能提升。我们将介绍常见的查询反模式和优化方法，包括避免 SELECT *、使用 EXISTS 代替 IN 等。</p>
      
      <h2>分区表策略</h2>
      <p>对于大型表，分区是提升查询性能的有效手段。PostgreSQL 支持范围分区、列表分区和哈希分区，我们将讨论如何选择合适的分区策略。</p>
      
      <h2>监控与调优</h2>
      <p>持续的监控是保持数据库健康的关键。我们将介绍 pg_stat_statements、auto_explain 等工具，以及关键的配置参数调优。</p>
    `,
    date: '2024-01-05',
    readTime: '9 分钟',
    category: '数据库',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&h=400&fit=crop',
    author: 'TechBlogger',
    views: 876,
  },
]

interface BlogPageProps {
  onArticleClick: (articleId: number) => void
}

function BlogPage({ onArticleClick }: BlogPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Background Noise */}
      <div className="bg-noise" />
      
      <Navbar />
      <Hero />
      
      {/* Articles Section */}
      <section id="articles" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-foreground">最新</span>
              <span className="gradient-text"> 文章</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              探索最新的技术趋势、实战教程和深度分析文章
            </p>
          </div>

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard 
                key={article.id} 
                {...article} 
                onClick={() => onArticleClick(article.id)}
              />
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="btn btn-secondary">
              查看更多文章
            </button>
          </div>
        </div>
      </section>

      <Categories />
      <About />
      <Footer />
    </div>
  )
}

type RouteType = 'home' | 'admin' | 'article' | 'category'

function App() {
  const [route, setRoute] = useState<RouteType>('home')
  const [selectedArticleId, setSelectedArticleId] = useState<number | null>(null)
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(null)

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash === '#/admin') {
        setRoute('admin')
        setSelectedArticleId(null)
        setSelectedCategorySlug(null)
      } else if (hash.startsWith('#/article/')) {
        const id = parseInt(hash.replace('#/article/', ''))
        if (!isNaN(id)) {
          setSelectedArticleId(id)
          setSelectedCategorySlug(null)
          setRoute('article')
        }
      } else if (hash.startsWith('#/category/')) {
        const slug = hash.replace('#/category/', '')
        if (slug) {
          setSelectedCategorySlug(slug)
          setSelectedArticleId(null)
          setRoute('category')
        }
      } else {
        setRoute('home')
        setSelectedArticleId(null)
        setSelectedCategorySlug(null)
      }
    }

    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const handleArticleClick = (articleId: number) => {
    window.location.hash = `#/article/${articleId}`
  }

  const handleBackToHome = () => {
    window.location.hash = ''
  }

  if (route === 'admin') {
    return <AdminPage />
  }

  if (route === 'article' && selectedArticleId) {
    const article = articles.find(a => a.id === selectedArticleId)
    if (article) {
      return <ArticleDetail article={article} onBack={handleBackToHome} />
    }
  }

  if (route === 'category' && selectedCategorySlug) {
    return (
      <CategoryPage
        slug={selectedCategorySlug}
        articles={articles}
        onBack={handleBackToHome}
        onArticleClick={handleArticleClick}
      />
    )
  }

  return <BlogPage onArticleClick={handleArticleClick} />
}

export default App
