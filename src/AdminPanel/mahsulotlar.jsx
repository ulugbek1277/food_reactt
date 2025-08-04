import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Package, Plus, Search, MoreHorizontal, Star } from "lucide-react"

const products = [
  {
    id: 1,
    name: 'MacBook Pro 16"',
    category: "Kompyuterlar",
    price: "25,000,000",
    stock: 15,
    rating: 4.8,
    image: "/placeholder.svg?height=60&width=60",
    status: "Mavjud",
  },
  {
    id: 2,
    name: "iPhone 15 Pro",
    category: "Telefonlar",
    price: "12,000,000",
    stock: 32,
    rating: 4.9,
    image: "/placeholder.svg?height=60&width=60",
    status: "Mavjud",
  },
  {
    id: 3,
    name: "Samsung Galaxy S24",
    category: "Telefonlar",
    price: "8,500,000",
    stock: 0,
    rating: 4.6,
    image: "/placeholder.svg?height=60&width=60",
    status: "Tugagan",
  },
  {
    id: 4,
    name: "iPad Air",
    category: "Planshetlar",
    price: "15,000,000",
    stock: 8,
    rating: 4.7,
    image: "/placeholder.svg?height=60&width=60",
    status: "Mavjud",
  },
]

export default function Mahsulotlar() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mahsulotlar</h1>
          <p className="text-gray-600 mt-1">Mahsulotlaringizni boshqaring va yangilarini qo'shing</p>
        </div>
        <Button className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Yangi mahsulot</span>
        </Button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Jami mahsulotlar</p>
                <p className="text-2xl font-bold text-gray-900">1,234</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Mavjud mahsulotlar</p>
                <p className="text-2xl font-bold text-gray-900">1,156</p>
              </div>
              <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                <div className="h-3 w-3 bg-green-500 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tugagan mahsulotlar</p>
                <p className="text-2xl font-bold text-gray-900">78</p>
              </div>
              <div className="h-8 w-8 bg-red-100 rounded-full flex items-center justify-center">
                <div className="h-3 w-3 bg-red-500 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Kategoriyalar</p>
                <p className="text-2xl font-bold text-gray-900">24</p>
              </div>
              <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Package className="h-4 w-4 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Products table */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Mahsulotlar ro'yxati</CardTitle>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input placeholder="Mahsulot qidirish..." className="pl-10 w-64" />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{product.name}</h3>
                    <p className="text-sm text-gray-500">{product.category}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <Star className="h-3 w-3 text-yellow-400 fill-current" />
                      <span className="text-xs text-gray-500">{product.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{product.price} so'm</p>
                    <p className="text-sm text-gray-500">Omborda: {product.stock} dona</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      product.status === "Mavjud" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}
                  >
                    {product.status}
                  </span>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
