import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Users, UserPlus, Search, MoreHorizontal, Mail, Phone } from "lucide-react"

const users = [
  {
    id: 1,
    name: "Alisher Karimov",
    email: "alisher@example.com",
    phone: "+998 90 123 45 67",
    role: "Administrator",
    status: "Faol",
    avatar: "AK",
    joinDate: "2024-01-15",
  },
  {
    id: 2,
    name: "Malika Tosheva",
    email: "malika@example.com",
    phone: "+998 91 234 56 78",
    role: "Moderator",
    status: "Faol",
    avatar: "MT",
    joinDate: "2024-02-20",
  },
  {
    id: 3,
    name: "Bobur Rahimov",
    email: "bobur@example.com",
    phone: "+998 93 345 67 89",
    role: "Foydalanuvchi",
    status: "Nofaol",
    avatar: "BR",
    joinDate: "2024-03-10",
  },
  {
    id: 4,
    name: "Nilufar Saidova",
    email: "nilufar@example.com",
    phone: "+998 94 456 78 90",
    role: "Foydalanuvchi",
    status: "Faol",
    avatar: "NS",
    joinDate: "2024-03-25",
  },
]

export default function Foydalanuvchilar() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Foydalanuvchilar</h1>
          <p className="text-gray-600 mt-1">Tizim foydalanuvchilarini boshqaring</p>
        </div>
        <Button className="flex items-center space-x-2">
          <UserPlus className="h-4 w-4" />
          <span>Yangi foydalanuvchi</span>
        </Button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Jami foydalanuvchilar</p>
                <p className="text-2xl font-bold text-gray-900">2,350</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Faol foydalanuvchilar</p>
                <p className="text-2xl font-bold text-gray-900">1,890</p>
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
                <p className="text-sm font-medium text-gray-600">Yangi foydalanuvchilar</p>
                <p className="text-2xl font-bold text-gray-900">+180</p>
              </div>
              <UserPlus className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Administratorlar</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
              <div className="h-8 w-8 bg-orange-100 rounded-full flex items-center justify-center">
                <Users className="h-4 w-4 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Users table */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Foydalanuvchilar ro'yxati</CardTitle>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input placeholder="Qidirish..." className="pl-10 w-64" />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {users.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {user.avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{user.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Mail className="h-3 w-3" />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Phone className="h-3 w-3" />
                        <span>{user.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{user.role}</p>
                    <p className="text-xs text-gray-500">Qo'shilgan: {user.joinDate}</p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === "Faol" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}
                  >
                    {user.status}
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
