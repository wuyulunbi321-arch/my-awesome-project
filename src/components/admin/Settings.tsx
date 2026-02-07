import { useState } from 'react'
import { Save, Globe, Bell, Shield, Palette, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const tabs = [
  { id: 'general', name: '基本设置', icon: Globe },
  { id: 'profile', name: '个人资料', icon: User },
  { id: 'appearance', name: '外观设置', icon: Palette },
  { id: 'notifications', name: '通知设置', icon: Bell },
  { id: 'security', name: '安全设置', icon: Shield },
]

export function Settings() {
  const [activeTab, setActiveTab] = useState('general')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">系统设置</h1>
          <p className="text-muted-foreground mt-1">管理您的博客设置和偏好</p>
        </div>
        <button className="btn btn-primary" onClick={handleSave}>
          <Save className="w-4 h-4" />
          {saved ? '已保存' : '保存更改'}
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Tabs */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
                  activeTab === tab.id
                    ? 'bg-primary/20 text-primary border border-primary/30'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                )}
              >
                <tab.icon className="w-5 h-5" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'general' && <GeneralSettings />}
          {activeTab === 'profile' && <ProfileSettings />}
          {activeTab === 'appearance' && <AppearanceSettings />}
          {activeTab === 'notifications' && <NotificationSettings />}
          {activeTab === 'security' && <SecuritySettings />}
        </div>
      </div>
    </div>
  )
}

function GeneralSettings() {
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl glass">
        <h2 className="text-lg font-semibold text-foreground mb-4">网站信息</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">网站名称</label>
            <input
              type="text"
              defaultValue="TechBlog"
              className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">网站描述</label>
            <textarea
              defaultValue="探索前沿科技，分享编程心得，记录技术成长之路。"
              rows={3}
              className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">网站 URL</label>
            <input
              type="url"
              defaultValue="https://techblog.com"
              className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary"
            />
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl glass">
        <h2 className="text-lg font-semibold text-foreground mb-4">SEO 设置</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Meta 关键词</label>
            <input
              type="text"
              defaultValue="科技博客, 编程, AI, Web开发"
              className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">启用 Sitemap</p>
              <p className="text-sm text-muted-foreground">自动生成网站地图</p>
            </div>
            <ToggleSwitch defaultChecked />
          </div>
        </div>
      </div>
    </div>
  )
}

function ProfileSettings() {
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl glass">
        <h2 className="text-lg font-semibold text-foreground mb-4">个人资料</h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-glow flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <button className="btn btn-secondary text-sm">更换头像</button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">显示名称</label>
              <input
                type="text"
                defaultValue="TechBlogger"
                className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">邮箱地址</label>
              <input
                type="email"
                defaultValue="admin@techblog.com"
                className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">个人简介</label>
            <textarea
              defaultValue="热爱技术的全栈开发者，专注于 AI 和 Web 开发领域。"
              rows={3}
              className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary resize-none"
            />
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl glass">
        <h2 className="text-lg font-semibold text-foreground mb-4">社交链接</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">GitHub</label>
            <input
              type="url"
              placeholder="https://github.com/username"
              className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Twitter</label>
            <input
              type="url"
              placeholder="https://twitter.com/username"
              className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function AppearanceSettings() {
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl glass">
        <h2 className="text-lg font-semibold text-foreground mb-4">主题设置</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">选择主题</label>
            <div className="grid grid-cols-3 gap-4">
              {['深色', '浅色', '跟随系统'].map((theme, i) => (
                <button
                  key={theme}
                  className={cn(
                    'p-4 rounded-xl border transition-colors text-center',
                    i === 0
                      ? 'bg-primary/20 border-primary text-primary'
                      : 'bg-muted border-border text-muted-foreground hover:border-primary/50'
                  )}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">主色调</label>
            <div className="flex gap-3">
              {['#8B5CF6', '#06B6D4', '#EC4899', '#10B981', '#F59E0B'].map((color, i) => (
                <button
                  key={color}
                  className={cn(
                    'w-10 h-10 rounded-full transition-transform hover:scale-110',
                    i === 0 && 'ring-2 ring-offset-2 ring-offset-background ring-primary'
                  )}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl glass">
        <h2 className="text-lg font-semibold text-foreground mb-4">布局设置</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">侧边栏固定</p>
              <p className="text-sm text-muted-foreground">保持侧边栏始终可见</p>
            </div>
            <ToggleSwitch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">紧凑模式</p>
              <p className="text-sm text-muted-foreground">减少内容间距</p>
            </div>
            <ToggleSwitch />
          </div>
        </div>
      </div>
    </div>
  )
}

function NotificationSettings() {
  return (
    <div className="p-6 rounded-2xl glass">
      <h2 className="text-lg font-semibold text-foreground mb-4">通知偏好</h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-foreground">新评论通知</p>
            <p className="text-sm text-muted-foreground">收到新评论时发送邮件通知</p>
          </div>
          <ToggleSwitch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-foreground">订阅通知</p>
            <p className="text-sm text-muted-foreground">有新订阅用户时通知</p>
          </div>
          <ToggleSwitch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-foreground">系统更新</p>
            <p className="text-sm text-muted-foreground">接收系统更新和安全通知</p>
          </div>
          <ToggleSwitch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-foreground">营销邮件</p>
            <p className="text-sm text-muted-foreground">接收产品推广和活动信息</p>
          </div>
          <ToggleSwitch />
        </div>
      </div>
    </div>
  )
}

function SecuritySettings() {
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl glass">
        <h2 className="text-lg font-semibold text-foreground mb-4">修改密码</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">当前密码</label>
            <input
              type="password"
              className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">新密码</label>
            <input
              type="password"
              className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">确认新密码</label>
            <input
              type="password"
              className="w-full px-4 py-2 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary"
            />
          </div>
          <button className="btn btn-primary">更新密码</button>
        </div>
      </div>

      <div className="p-6 rounded-2xl glass">
        <h2 className="text-lg font-semibold text-foreground mb-4">两步验证</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-foreground">启用两步验证</p>
            <p className="text-sm text-muted-foreground">使用验证器 App 增强账户安全</p>
          </div>
          <ToggleSwitch />
        </div>
      </div>

      <div className="p-6 rounded-2xl glass border border-red-400/30">
        <h2 className="text-lg font-semibold text-red-400 mb-4">危险区域</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-foreground">删除账户</p>
            <p className="text-sm text-muted-foreground">永久删除您的账户和所有数据</p>
          </div>
          <button className="px-4 py-2 rounded-xl bg-red-400/20 text-red-400 text-sm font-medium hover:bg-red-400/30 transition-colors">
            删除账户
          </button>
        </div>
      </div>
    </div>
  )
}

function ToggleSwitch({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked)
  
  return (
    <button
      onClick={() => setChecked(!checked)}
      className={cn(
        'relative w-12 h-6 rounded-full transition-colors',
        checked ? 'bg-primary' : 'bg-muted'
      )}
    >
      <span
        className={cn(
          'absolute top-1 w-4 h-4 rounded-full bg-white transition-transform',
          checked ? 'translate-x-7' : 'translate-x-1'
        )}
      />
    </button>
  )
}
