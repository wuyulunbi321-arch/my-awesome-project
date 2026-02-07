import { useState } from 'react'
import { AdminSidebar, AdminHeader } from './AdminLayout'
import { Dashboard } from './Dashboard'
import { ArticleManager } from './ArticleManager'
import { CategoryManager } from './CategoryManager'
import { CommentManager } from './CommentManager'
import { Settings } from './Settings'

export function AdminPage() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'articles':
        return <ArticleManager />
      case 'categories':
        return <CategoryManager />
      case 'comments':
        return <CommentManager />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Background Noise */}
      <div className="bg-noise" />

      {/* Sidebar */}
      <AdminSidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content */}
      <div className="lg:pl-64">
        <AdminHeader onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="p-4 lg:p-8">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}
