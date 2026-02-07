import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export interface Category {
  id: number
  name: string
  slug: string
  icon: string
  articleCount: number
  color: string
}

const defaultCategories: Category[] = [
  { id: 1, name: '人工智能', slug: 'ai', icon: 'Brain', articleCount: 24, color: 'text-primary' },
  { id: 2, name: 'Web开发', slug: 'web', icon: 'Code', articleCount: 36, color: 'text-secondary' },
  { id: 3, name: '云计算', slug: 'cloud', icon: 'Cloud', articleCount: 18, color: 'text-accent' },
  { id: 4, name: '移动开发', slug: 'mobile', icon: 'Smartphone', articleCount: 12, color: 'text-primary' },
  { id: 5, name: '数据库', slug: 'database', icon: 'Database', articleCount: 15, color: 'text-secondary' },
  { id: 6, name: '网络安全', slug: 'security', icon: 'Shield', articleCount: 9, color: 'text-accent' },
]

interface DataContextType {
  categories: Category[]
  addCategory: (category: Omit<Category, 'id' | 'articleCount'>) => void
  updateCategory: (id: number, data: Partial<Category>) => void
  deleteCategory: (id: number) => void
}

const DataContext = createContext<DataContextType | null>(null)

const STORAGE_KEY = 'techblog_categories'

export function DataProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<Category[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : defaultCategories
    } catch {
      return defaultCategories
    }
  })

  // Persist to localStorage whenever categories change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories))
  }, [categories])

  const addCategory = (data: Omit<Category, 'id' | 'articleCount'>) => {
    const newCategory: Category = {
      ...data,
      id: Date.now(),
      articleCount: 0,
    }
    setCategories((prev) => [...prev, newCategory])
  }

  const updateCategory = (id: number, data: Partial<Category>) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, ...data } : cat))
    )
  }

  const deleteCategory = (id: number) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id))
  }

  return (
    <DataContext.Provider
      value={{
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}
