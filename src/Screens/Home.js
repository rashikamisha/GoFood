import React, { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import Card from "../Components/Card";
import Footer from "../Components/Footer";
import { useCart, useDispatchCart } from "../Components/ContextReducer";

export default function Home() {
  const dispatch = useDispatchCart();
  const [search, setSearch] = useState(""); // search value
  const [FoodItem, setFoodItem] = useState([]);
  const [FoodCat, setFoodCat] = useState([]);

  // 🔹 Dummy food data (20+ items)
  const dummyFoodData = [

    { _id: "1", name: "Margherita Pizza", CategoryName: "Fast Food", img: "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg", options: [{ Small: 150, Medium: 250, Large: 350 }] },
    { _id: "2", name: "Veg Burger", CategoryName: "Fast Food", img: "https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg", options: [{ Small: 80, Medium: 120, Large: 160 }] },
    { _id: "3", name: "French Fries", CategoryName: "Fast Food", img: "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg", options: [{ Small: 60, Medium: 100, Large: 140 }] },
    { _id: "4", name: "Sandwich", CategoryName: "Fast Food", img: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg", options: [{ Small: 70, Medium: 120, Large: 170 }] },
    { _id: "5", name: "Chocolate Ice Cream", CategoryName: "Desserts", img: "https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg", options: [{ Single: 50, Double: 90 }] },
    { _id: "6", name: "Chocolate Cake", CategoryName: "Desserts", img: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg", options: [{ Slice: 120, HalfKg: 350 }] },
    { _id: "7", name: "Coffee", CategoryName: "Beverages", img: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", options: [{ Glass: 50, Large: 90 }] },
    { _id: "8", name: "Milkshake", CategoryName: "Beverages", img: "https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg", options: [{ Small: 70, Medium: 110, Large: 150 }] },
    { _id: "9", name: "Orange Juice", CategoryName: "Beverages", img: "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg", options: [{ Small: 70, Medium: 110, Large: 150 }] },
    { _id: "10", name: "Paneer Tikka", CategoryName: "Indian", img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg", options: [{ Half: 200, Full: 320 }] },
    { _id: "11", name: "Paneer Butter Masala", CategoryName: "Indian", img: "https://images.pexels.com/photos/9609831/pexels-photo-9609831.jpeg", options: [{ Half: 120, Full: 320 }] },
    { _id: "12", name: "Chole Bhature", CategoryName: "Indian", img: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg", options: [{ Plate: 80 }] },
    { _id: "13", name: "Dal Tadka", CategoryName: "Indian", img: "https://images.pexels.com/photos/12737917/pexels-photo-12737917.jpeg", options: [{ Plate: 100 }] },
    { _id: "14", name: "Veg Biryani", CategoryName: "Indian", img: "https://images.pexels.com/photos/1117862/pexels-photo-1117862.jpeg", options: [{ Half: 120, Full: 280 }] },
    { _id: "15", name: "Lakhnavi Biryani", CategoryName: "Indian", img: "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg", options: [{ Half: 150, Full: 280 }] },
    { _id: "16", name: "Naan", CategoryName: "Indian", img: "https://images.pexels.com/photos/30203311/pexels-photo-30203311.jpeg", options: [{ Half: 150, Full: 280 }] },
    { _id: "17", name: "Veg Momos", CategoryName: "Fast Food", img: "https://images.pexels.com/photos/6646369/pexels-photo-6646369.jpeg", options: [{ Small: 80, Medium: 140, Large: 200 }] },
    { _id: "18", name: "Chocolate Brownie", CategoryName: "Desserts", img: "https://images.pexels.com/photos/227432/pexels-photo-227432.jpeg", options: [{ Small: 90, Medium: 150, Large: 220 }] },
    { _id: "19", name: "Samosa", CategoryName: "Indian", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950", options: [{ Small: 10, Medium: 20, Large: 30 }] },
    { _id: "20", name: "Dal Makhani", CategoryName: "Indian", img: "https://images.pexels.com/photos/674574/pexels-photo-674574.jpeg", options: [{ Bowl: 140, Full: 260 }] },
     { _id: "1", name: "Margherita Pizza", CategoryName: "Fast Food", img: "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg", options: [{ Small: 150, Medium: 250, Large: 350 }] },
    { _id: "2", name: "Veg Burger", CategoryName: "Fast Food", img: "https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg", options: [{ Small: 80, Medium: 120, Large: 160 }] },
    { _id: "3", name: "French Fries", CategoryName: "Fast Food", img: "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg", options: [{ Small: 60, Medium: 100, Large: 140 }] },
    { _id: "4", name: "Sandwich", CategoryName: "Fast Food", img: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg", options: [{ Small: 70, Medium: 120, Large: 170 }] },
    { _id: "5", name: "Chocolate Ice Cream", CategoryName: "Desserts", img: "https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg", options: [{ Single: 50, Double: 90 }] },
    { _id: "6", name: "Chocolate Cake", CategoryName: "Desserts", img: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg", options: [{ Slice: 120, HalfKg: 350 }] },
    { _id: "7", name: "Coffee", CategoryName: "Beverages", img: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", options: [{ Glass: 50, Large: 90 }] },
    { _id: "8", name: "Milkshake", CategoryName: "Beverages", img: "https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg", options: [{ Small: 70, Medium: 110, Large: 150 }] },
    { _id: "9", name: "Orange Juice", CategoryName: "Beverages", img: "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg", options: [{ Small: 70, Medium: 110, Large: 150 }] },
    { _id: "10", name: "Paneer Tikka", CategoryName: "Indian", img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg", options: [{ Half: 200, Full: 320 }] },
    { _id: "11", name: "Paneer Butter Masala", CategoryName: "Indian", img: "https://images.pexels.com/photos/9609831/pexels-photo-9609831.jpeg", options: [{ Half: 120, Full: 320 }] },
    { _id: "12", name: "Chole Bhature", CategoryName: "Indian", img: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg", options: [{ Plate: 80 }] },
    { _id: "13", name: "Dal Tadka", CategoryName: "Indian", img: "https://images.pexels.com/photos/12737917/pexels-photo-12737917.jpeg", options: [{ Plate: 100 }] },
    { _id: "14", name: "Veg Biryani", CategoryName: "Indian", img: "https://images.pexels.com/photos/1117862/pexels-photo-1117862.jpeg", options: [{ Half: 120, Full: 280 }] },
    { _id: "15", name: "Lakhnavi Biryani", CategoryName: "Indian", img: "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg", options: [{ Half: 150, Full: 280 }] },
    { _id: "16", name: "Naan", CategoryName: "Indian", img: "https://images.pexels.com/photos/30203311/pexels-photo-30203311.jpeg", options: [{ Half: 150, Full: 280 }] },
    { _id: "17", name: "Veg Momos", CategoryName: "Fast Food", img: "https://images.pexels.com/photos/6646369/pexels-photo-6646369.jpeg", options: [{ Small: 80, Medium: 140, Large: 200 }] },
    { _id: "18", name: "Chocolate Brownie", CategoryName: "Desserts", img: "https://images.pexels.com/photos/227432/pexels-photo-227432.jpeg", options: [{ Small: 90, Medium: 150, Large: 220 }] },
    { _id: "19", name: "Samosa", CategoryName: "Indian", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950", options: [{ Small: 10, Medium: 20, Large: 30 }] },
    { _id: "20", name: "Dal Makhani", CategoryName: "Indian", img: "https://images.pexels.com/photos/674574/pexels-photo-674574.jpeg", options: [{ Bowl: 140, Full: 260 }] }

  ];

  // 🔹 Dummy categories
  const dummyCategories = [
    { _id: "c1", CategoryName: "Fast Food" },
    { _id: "c2", CategoryName: "Desserts" },
    { _id: "c3", CategoryName: "Beverages" },
    { _id: "c4", CategoryName: "Indian" }
  ];

  // 🔹 Load dummy data on mount
  useEffect(() => {
    setFoodItem(dummyFoodData);
    setFoodCat(dummyCategories);
  }, []);

  return (
    <div>
      {/* 🔹 Navbar */}
      <Navbar />

      {/* 🔹 Carousel + Search */}
      <div id="carouselExampleFade" className="carousel slide carousel-fade">
        <div className="carousel-inner">
          <div className="carousel-caption" style={{ zIndex: "10" }}>
            <form className="d-flex" role="search" onSubmit={(e) => e.preventDefault()}>
              <input
                className="form-control me-2 ms-3"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search"
              />
            </form>
          </div>

          <div className="carousel-item active">
            <img src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg"
              style={{ filter: "brightness(30%)" }}
              className="d-block w-100"
              alt="carousel" />
          </div>
          <div className="carousel-item">
            <img src="https://images.moneycontrol.com/static-mcnews/2023/10/pexels-anil-sharma-10580198-770x433.jpg"
              style={{ filter: "brightness(30%)" }}
              className="d-block w-100"
              alt="carousel" />
          </div>
          <div className="carousel-item">
            <img src="https://www.tastingtable.com/img/gallery/20-delicious-indian-dishes-you-have-to-try-at-least-once/l-intro-1645057933.jpg"
              style={{ filter: "brightness(30%)" }}
              className="d-block w-100"
              alt="carousel" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* 🔹 Food Categories & Cards */}
      <div className="container">
        {Array.isArray(FoodCat) && FoodCat.map((category) => (
          <div key={category._id} className="row mb-4">
            <h3 className="text-white mt-3">{category.CategoryName}</h3>
            <hr />
            {Array.isArray(FoodItem) &&
              FoodItem.filter(item => item.CategoryName === category.CategoryName &&
                item.name.toLowerCase().includes(search.toLowerCase()))
                .map(item => (
                  <div className="col-12 col-md-6 col-lg-3" key={item._id}>
                    <Card foodItem={item} options={item.options[0]} />
                  </div>
                ))
            }
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}
