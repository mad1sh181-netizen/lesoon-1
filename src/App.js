import './App.css';
import { useState } from 'react';
// Rasmlar (Unsplashdan bepul)
const menuData = {
  milliy: [
    { name: "Tantana Osh", price: "180 000", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800" },
    { name: "Manti", price: "90 000", desc: "Qovoq yoki go‘shtli", img: "https://i.pinimg.com/736x/01/6c/8e/016c8ed658f775ed65647ecfa26bb51b.jpg" },
    { name: "Somsa", price: "25 000", desc: "Tandirda yangi pishgan", img: "https://i.pinimg.com/736x/64/a2/b9/64a2b9268c78ac1849a219e97c425fe0.jpg" },
    { name: "Lag‘mon", price: "85 000", img: "https://i.pinimg.com/736x/6a/a8/74/6aa87403c05fe4e4d033771bf81d947d.jpg" }
  ],
  ichimliklar: ["Fanta", "Coca-Cola", "Flash", "Moxito", "Choy", "Kofe"],
  desert: ["Cheesecake", "Medovik", "Napoleon", "Tiramisu", "Eclair"],
  fastfood: ["Lavash", "Big Burger", "Hot Dog", "Kartoshka Fri", "Donar"]
};

function App() {
  const [name, newname] = useState("Madina");
  const [avtamobil, newavtomobil] = useState([
   {nomi:"Gentra", rangi:"oq", narxi:15000 , id:1},
    {nomi:"Gentra", rangi:"oq", narxi:15000 , id:2},
     {nomi:"Gentra", rangi:"oq", narxi:15000 , id:3}
  ]);
  const changeName = () => {
    newavtomobil([
      {name:"BMW" , id1:4},
      {name:"L9", id2:5},
      
    ]);
  }
  return (
    <div className="App">
      <h1>OSHXONA MENYuSI</h1>

     <button onClick={changeName}> New cars</button>
      <h2>Milliy taomlar </h2>

      {avtamobil.map((event) =>{
        return(
          <div>
            <h1>{event.name} {event.name}</h1>
          </div>
        )
      }
      
    )}
    

      </div>
        );
      }

export default App;
