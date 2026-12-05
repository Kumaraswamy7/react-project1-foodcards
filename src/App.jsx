import React from 'react'
import Card from './components/Card'

const App = () => {
  const foodItems = [
  {
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    name: "Classic Burger",
    description: "Juicy grilled beef patty with fresh lettuce, cheese, and tomato.",
    price: "$6.50",
    status: "in-stock",
    stocksize: 40
  },
  {
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    name: "Margherita Pizza",
    description: "Fresh mozzarella, basil, and rich tomato sauce on a crispy crust.",
    price: "$9.99",
    status: "in-stock",
    stocksize: 35
  },
  {
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600",
    name: "Grilled Chicken",
    description: "Tender grilled chicken seasoned with aromatic herbs and spices.",
    price: "$12.50",
    status: "low-stock",
    stocksize: 8
  },
  {
    image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600",
    name: "Cheese Burger",
    description: "Classic beef burger layered with melted cheddar cheese.",
    price: "$7.50",
    status: "in-stock",
    stocksize: 28
  },
  {
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    name: "Pasta Alfredo",
    description: "Creamy Alfredo pasta tossed with parmesan and fresh herbs.",
    price: "$10.50",
    status: "in-stock",
    stocksize: 22
  },
  {
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
    name: "Chicken Ramen",
    description: "Japanese noodle soup with savory broth, chicken, and vegetables.",
    price: "$11.00",
    status: "low-stock",
    stocksize: 5
  },
  {
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600",
    name: "Fresh Garden Salad",
    description: "Nutritious mix of fresh greens, tomatoes, cucumber, and avocado.",
    price: "$5.99",
    status: "in-stock",
    stocksize: 45
  },
  {
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600",
    name: "Pepperoni Pizza",
    description: "Crispy pizza topped with mozzarella, pepperoni, and tomato sauce.",
    price: "$12.99",
    status: "in-stock",
    stocksize: 18
  },
  {
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600",
    name: "Strawberry Cake",
    description: "Soft vanilla sponge layered with fresh strawberries and cream.",
    price: "$8.50",
    status: "low-stock",
    stocksize: 6
  },
  {
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600",
    name: "Chocolate Donuts",
    description: "Fluffy glazed donuts topped with rich chocolate frosting.",
    price: "$4.50",
    status: "in-stock",
    stocksize: 32
  },
  {
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
    name: "Vanilla Ice Cream",
    description: "Smooth and creamy vanilla ice cream made for a refreshing treat.",
    price: "$3.99",
    status: "in-stock",
    stocksize: 50
  },
  {
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600",
    name: "Chicken Sandwich",
    description: "Crispy chicken breast with lettuce, tomato, and creamy sauce.",
    price: "$7.99",
    status: "low-stock",
    stocksize: 9
  },
  {
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600",
    name: "Buddha Bowl",
    description: "Healthy bowl with quinoa, fresh vegetables, and nutritious toppings.",
    price: "$9.50",
    status: "in-stock",
    stocksize: 24
  },
  {
    image: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=600",
    name: "Crispy Chicken Wings",
    description: "Golden fried chicken wings coated with a flavorful spicy glaze.",
    price: "$8.99",
    status: "in-stock",
    stocksize: 30
  },
  {
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600",
    name: "French Fries",
    description: "Golden crispy potato fries lightly seasoned with sea salt.",
    price: "$3.50",
    status: "in-stock",
    stocksize: 60
  },
  {
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=600",
    name: "Sushi Platter",
    description: "Japanese sushi rolls prepared with rice and fresh ingredients.",
    price: "$14.99",
    status: "low-stock",
    stocksize: 4
  },
  {
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
    name: "Tomato Soup",
    description: "Warm and comforting tomato soup with herbs and creamy seasoning.",
    price: "$5.50",
    status: "in-stock",
    stocksize: 20
  },
  {
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600",
    name: "Fresh Bread",
    description: "Soft, wholesome bakery bread with a golden crust.",
    price: "$4.00",
    status: "in-stock",
    stocksize: 26
  },
  {
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600",
    name: "Fruit Bowl",
    description: "Refreshing combination of seasonal fruits rich in vitamins and fiber.",
    price: "$6.00",
    status: "low-stock",
    stocksize: 7
  },
  {
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    name: "Avocado Salad",
    description: "Fresh avocado tossed with leafy greens and colorful vegetables.",
    price: "$8.50",
    status: "in-stock",
    stocksize: 15
  }
];
  return (
    
    <div  className='parent'>
      {foodItems.map(function(elem,idx){
        return <div key={idx}>
          <Card img={elem.image} name={elem.name} description={elem.description} price={elem.price} status={elem.status} stocksize={elem.stocksize}/>
        </div>
      })}
    </div>
  )
}

export default App
