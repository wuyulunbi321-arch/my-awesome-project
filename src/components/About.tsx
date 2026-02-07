import { User, MapPin, Briefcase, ExternalLink } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-gradient-glow opacity-20 blur-xl" />
              <div className="absolute top-4 left-4 w-full h-full rounded-3xl border border-primary/30" />
              
              {/* Main Card */}
              <div className="relative w-full h-full rounded-3xl glass overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-glow flex items-center justify-center shadow-glow">
                      <User className="w-16 h-16 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">TechBlogger</h3>
                    <p className="text-muted-foreground">全栈开发者 & 技术布道者</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-foreground">关于</span>
              <span className="gradient-text"> 我</span>
            </h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              大家好！我是一名热爱技术的全栈开发者，拥有5年以上的软件开发经验。
              我相信技术可以改变世界，而分享知识是推动技术进步的最佳方式。
            </p>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              这个博客是我记录学习历程、分享技术心得的地方。无论是最新的AI技术、
              前端框架，还是后端架构，我都会在这里分享我的见解和实战经验。
            </p>

            {/* Info Cards */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-4 rounded-xl glass">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">职业</p>
                  <p className="font-medium text-foreground">高级全栈工程师</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 rounded-xl glass">
                <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">位置</p>
                  <p className="font-medium text-foreground">中国 · 深圳</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4">
              <a href="#" className="btn btn-primary">
                联系我
                <ExternalLink className="w-4 h-4" />
              </a>
              <a href="#" className="btn btn-secondary">
                查看简历
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
