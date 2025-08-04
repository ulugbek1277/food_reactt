import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ShoppingCart, Search, MoreHorizontal, Eye, Truck } from "lucide-react"

const orders = [
  {
    id: "#3210",
    customer: "Alisher Karimov",
    products: "MacBook Pro, iPhone 15",
    amount: "37,000,000",
    status: "Tugallangan",
    statusColor: "bg-green-100 text-green-800",
    date: "2024-03-15",
    items: 2,
  },
  {
    id: "#3209",
    customer: "Malika Tosheva",
    products: "Samsung Galaxy S24",
    amount: "8,500,000",
    status: "Yetkazilmoqda",
    statusColor: "bg-blue-100 text-blue-800",
    date: "2024-03-14",
    items: 1,
  },
  {
    id: "#3208",
    customer: "Bobur Rahimov",
    products: "iPad Air, AirPods",
    amount: "18,000,000",
    status: "Jarayonda",
    statusColor: "bg-yellow-100 text-yellow-800",
    date: "2024-03-13",
    items: 2,
  },
  {
    id: "#3207",
    customer: "Nilufar Saidova",
    products: "MacBook Air",
    amount: "15,000,000",
    status: "Bekor qilingan",
    statusColor: "bg-red-100 text-red-800",
    date: "2024-03-12",
    items: 1,
  },
]

export default function Buyurtmalar() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Buyurtmalar</h1>
          <p className="text-gray-600 mt-1">Barcha buyurtmalarni kuzatib boring</p>
        </div>
        <Button className="flex items-center space-x-2">
          <ShoppingCart className="h-4 w-4" />
          <span>Yangi buyurtma</span>
        </Button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Jami buyurtmalar</p>
                <p className="text-2xl font-bold text-gray-900">12,234</p>
              </div>
              <ShoppingCart className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tugallangan</p>
                <p className="text-2xl font-bold text-gray-900">8,456</p>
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
                <p className="text-sm font-medium text-gray-600">Jarayonda</p>
                <p className="text-2xl font-bold text-gray-900">2,890</p>
              </div>
              <Truck className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Bekor qilingan</p>
                <p className="text-2xl font-bold text-gray-900">888</p>
              </div>
              <div className="h-8 w-8 bg-red-100 rounded-full flex items-center justify-center">
                <div className="h-3 w-3 bg-red-500 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Orders table */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Buyurtmalar ro'yxati</CardTitle>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input placeholder="Buyurtma qidirish..." className="pl-10 w-64" />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white font-semibold">
                    {order.id.slice(-2)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{order.customer}</h3>
                    <p className="text-sm text-gray-500">{order.products}</p>
                    <p className="text-xs text-gray-400">
                      {order.date} • {order.items} mahsulot
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{order.amount} so'm</p>
                    <p className="text-sm text-gray-500">{order.id}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${order.statusColor}`}>
                    {order.status}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="icon">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}