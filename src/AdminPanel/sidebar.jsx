"use client"

import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  BarChart3,
  Settings,
  FileText,
  Package,
  X,
  ChevronDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const menuItems = [
  {
    id: "dashboard",
    title: "Boshqaruv Paneli",
    icon: LayoutDashboard,
  },
  {
    id: "users",
    title: "Foydalanuvchilar",
    icon: Users,
    badge: "24",
  },
  {
    id: "products",
    title: "Mahsulotlar",
    icon: Package,
    submenu: [
      { id: "products-all", title: "Barcha mahsulotlar" },
      { id: "products-categories", title: "Kategoriyalar" },
      { id: "products-new", title: "Yangi qo'shish" },
    ],
  },
  {
    id: "orders",
    title: "Buyurtmalar",
    icon: ShoppingCart,
    badge: "12",
  },
  {
    id: "reports",
    title: "Hisobotlar",
    icon: BarChart3,
  },
  {
    id: "documents",
    title: "Hujjatlar",
    icon: FileText,
  },
  {
    id: "settings",
    title: "Sozlamalar",
    icon: Settings,
  },
]

export default function Sidebar({ onClose, currentPage, setCurrentPage }) {
  const [expandedItems, setExpandedItems] = useState([])

  const toggleExpanded = (title) => {
    setExpandedItems((prev) => (prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]))
  }

  const handleMenuClick = (item) => {
    if (item.submenu) {
      toggleExpanded(item.title)
    } else {
      if (setCurrentPage && typeof setCurrentPage === "function") {
        setCurrentPage(item.id)
      }
      if (onClose && typeof onClose === "function") {
        onClose() // Close mobile sidebar
      }
    }
  }

  const handleSubmenuClick = (subItem) => {
    if (setCurrentPage && typeof setCurrentPage === "function") {
      setCurrentPage(subItem.id)
    }
    if (onClose && typeof onClose === "function") {
      onClose() // Close mobile sidebar
    }
  }

  return (
    <div className="h-full bg-white shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <span className="font-bold text-xl text-gray-900">Admin Panel</span>
        </div>
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => (
          <div key={item.title}>
            <div
              className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                currentPage === item.id
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => handleMenuClick(item)}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.title}</span>
              </div>
              <div className="flex items-center space-x-2">
                {item.badge && (
                  <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                    {item.badge}
                  </span>
                )}
                {item.submenu && (
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${expandedItems.includes(item.title) ? "rotate-180" : ""}`}
                  />
                )}
              </div>
            </div>

            {/* Submenu */}
            {item.submenu && expandedItems.includes(item.title) && (
              <div className="ml-8 mt-2 space-y-1">
                {item.submenu.map((subItem) => (
                  <div
                    key={subItem.title}
                    className={`p-2 text-sm rounded cursor-pointer transition-colors ${
                      currentPage === subItem.id
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                    onClick={() => handleSubmenuClick(subItem)}
                  >
                    {subItem.title}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-4 text-white">
          <h4 className="font-semibold text-sm">Premium rejaga o'ting</h4>
          <p className="text-xs opacity-90 mt-1">Ko'proq imkoniyatlar oling</p>
          <Button size="sm" className="mt-2 bg-white text-blue-600 hover:bg-gray-100">
            Yangilash
          </Button>
        </div>
      </div>
    </div>
  )
}
