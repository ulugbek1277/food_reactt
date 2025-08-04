"use client"

import { useState } from "react"
import Dashboard from "../dashboard"
import AdminLayout from "../admin-layout"
import Foydalanuvchilar from "../pages/foydalanuvchilar"
import Mahsulotlar from "../pages/mahsulotlar"
import Buyurtmalar from "../pages/buyurtmalar"

export default function Page() {
  const [currentPage, setCurrentPage] = useState("dashboard")

  const renderPageContent = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />
      case "users":
        return <Foydalanuvchilar />
      case "products":
      case "products-all":
        return <Mahsulotlar />
      case "orders":
        return <Buyurtmalar />
      case "reports":
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900">Hisobotlar</h2>
            <p className="text-gray-600 mt-2">Bu sahifa tez orada tayyor bo'ladi</p>
          </div>
        )
      case "documents":
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900">Hujjatlar</h2>
            <p className="text-gray-600 mt-2">Bu sahifa tez orada tayyor bo'ladi</p>
          </div>
        )
      case "settings":
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900">Sozlamalar</h2>
            <p className="text-gray-600 mt-2">Bu sahifa tez orada tayyor bo'ladi</p>
          </div>
        )
      default:
        return <Dashboard />
    }
  }

  return (
    <AdminLayout currentPage={currentPage} setCurrentPage={setCurrentPage}>
      {renderPageContent()}
    </AdminLayout>
  )
}
