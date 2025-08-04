import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Users, ShoppingCart, DollarSign, ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react"

const stats = [
  {
    title: "Jami daromad",
    value: "45,231,000",
    currency: "so'm",
    change: "+20.1%",
    changeType: "increase",
    icon: DollarSign,
    color: "text-green-600",
  },
  {
    title: "Foydalanuvchilar",
    value: "2,350",
    change: "+180",
    changeType: "increase",
    icon: Users,
    color: "text-blue-600",
  },
  {
    title: "Buyurtmalar",
    value: "12,234",
    change: "-19",
    changeType: "decrease",
    icon: ShoppingCart,
    color: "text-purple-600",
  },
  {
    title: "Konversiya",
    value: "3.24%",
    change: "+2.5%",
    changeType: "increase",
    icon: TrendingUp,
    color: "text-orange-600",
  },
]

const recentOrders = [
  {
    id: "#3210",
    customer: "Alisher Karimov",
    product: "MacBook Pro",
    amount: "25,000,000",
    status: "Tugallangan",
    statusColor: "bg-green-100 text-green-800",
  },
  {
    id: "#3209",
    customer: "Malika Tosheva",
    product: "iPhone 15",
    amount: "12,000,000",
    status: "Jarayonda",
    statusColor: "bg-yellow-100 text-yellow-800",
  },
  {
    id: "#3208",
    customer: "Bobur Rahimov",
    product: "Samsung Galaxy",
    amount: "8,500,000",
    status: "Bekor qilingan",
    statusColor: "bg-red-100 text-red-800",
  },
  {
    id: "#3207",
    customer: "Nilufar Saidova",
    product: "iPad Air",
    amount: "15,000,000",
    status: "Tugallangan",
    statusColor: "bg-green-100 text-green-800",
  },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Boshqaruv Paneli</h1>
          <p className="text-gray-600 mt-1">Biznesingizni boshqaring va rivojlantiring</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">Hisobot yuklash</Button>
          <Button>Yangi buyurtma</Button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <div className="flex items-baseline space-x-1">
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    {stat.currency && <span className="text-sm text-gray-500">{stat.currency}</span>}
                  </div>
                  <div className="flex items-center mt-2">
                    {stat.changeType === "increase" ? (
                      <ArrowUpRight className="h-4 w-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-500" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        stat.changeType === "increase" ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">o'tgan oyga nisbatan</span>
                  </div>
                </div>
                <div className={`p-3 rounded-full bg-gray-50 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent orders */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>So'nggi buyurtmalar</CardTitle>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center space-x-4">
                    <div>
                      <p className="font-medium text-gray-900">{order.customer}</p>
                      <p className="text-sm text-gray-500">
                        {order.id} • {order.product}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold">{order.amount} so'm</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${order.statusColor}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Button variant="outline" className="w-full bg-transparent">
                Barcha buyurtmalarni ko'rish
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick actions */}
        <Card>
          <CardHeader>
            <CardTitle>Tezkor amallar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <Users className="h-4 w-4 mr-2" />
              Yangi foydalanuvchi qo'shish
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Mahsulot qo'shish
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <TrendingUp className="h-4 w-4 mr-2" />
              Hisobot yaratish
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <DollarSign className="h-4 w-4 mr-2" />
              To'lovlarni ko'rish
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Chart section */}
      <Card>
        <CardHeader>
          <CardTitle>Sotuv statistikasi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <p className="text-gray-600">Grafik bu yerda ko'rsatiladi</p>
              <p className="text-sm text-gray-500 mt-1">Chart.js yoki boshqa grafik kutubxonasi bilan</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
