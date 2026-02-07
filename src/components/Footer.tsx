import { Github, Twitter, Mail, Rss, Heart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="relative py-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-glow flex items-center justify-center">
                <span className="text-white font-bold">T</span>
              </div>
              <span className="text-xl font-bold gradient-text">TechBlog</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              一个专注于分享前沿科技、编程技术和开发经验的个人博客。
              致力于用简洁清晰的方式，帮助开发者提升技能。
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 rounded-xl glass-hover flex items-center justify-center text-muted-foreground hover:text-foreground">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl glass-hover flex items-center justify-center text-muted-foreground hover:text-foreground">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl glass-hover flex items-center justify-center text-muted-foreground hover:text-foreground">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl glass-hover flex items-center justify-center text-muted-foreground hover:text-foreground">
                <Rss className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">快速链接</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">首页</a></li>
              <li><a href="#articles" className="text-muted-foreground hover:text-foreground transition-colors">全部文章</a></li>
              <li><a href="#categories" className="text-muted-foreground hover:text-foreground transition-colors">技术分类</a></li>
              <li><a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">关于作者</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">订阅更新</h3>
            <p className="text-muted-foreground text-sm mb-4">
              订阅获取最新技术文章和教程更新
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="输入邮箱"
                className="flex-1 px-4 py-2 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
              />
              <button type="submit" className="btn btn-primary px-4 py-2 text-sm">
                订阅
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 TechBlog. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-accent fill-accent" /> by a passionate developer
          </p>
        </div>
      </div>
    </footer>
  )
}
