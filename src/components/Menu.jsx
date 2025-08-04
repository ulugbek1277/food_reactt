"use client"
import { useState, useEffect } from "react"
import "../styles/menu.css"
import axios from "axios"

const Menu = () => {
  const [menuItems, setMenuItems] = useState([])
  const [activeCategory, setActiveCategory] = useState("all")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/Foods/")
        const foods = response.data

        setMenuItems(foods)

        // Kategoriya nomlarini avtomatik ajratib olish
        const uniqueCategories = [...new Set(foods.map(item => item.category))]
        setCategories(uniqueCategories)
        setLoading(false)
      } catch (err) {
        console.error("Xatolik:", err)
        setError("Ma'lumot olishda xatolik yuz berdi.")
        setLoading(false)
      }
    }

    fetchFoods()
  }, [])

  const filteredFoods =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter(item => item.category === activeCategory)

  if (loading) return <p>Yuklanmoqda...</p>
  if (error) return <p>{error}</p>

  return (
    <div className="menu">
      {/* Hero */}
      <section className="menu-hero">
        <div className="container">
          <h1 className="menu-title">Bizning menyumiz</h1>
          <p className="menu-description">Eng mazali va sifatli taomlarni tanlang</p>
        </div>
      </section>

      {/* Kategoriyalar */}
      <section className="menu-categories">
        <div className="container">
          <div className="category-tabs">
            <button
              className={`category-tab ${activeCategory === "all" ? "active" : ""}`}
              onClick={() => setActiveCategory("all")}
            >
              Hammasi
            </button>
            {categories.map((category, idx) => (
              <button
                key={idx}
                className={`category-tab ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="menu-items">
        <div className="container">
          <div className="menu-grid">
            {filteredFoods.map((item) => (
              <div key={item.id} className="menu-card">
                <div className="menu-image">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} />
                </div>
                <div className="menu-content">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="menu-footer">
                    <span className="price">{item.price} so'm</span>
                    <button className="btn-primary small">Buyurtma</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Menu