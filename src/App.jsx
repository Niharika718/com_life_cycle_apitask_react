import React, { useEffect, useState } from "react";
const App = () => {
  const [data, setData] = useState([])
  useEffect(() => {
    async function apiCalling() {
      let r = await fetch('https://fakestoreapi.com/products')
      let r1 = await r.json()
      console.log(r1)
      setData(r1)
    }
    apiCalling()
  }, [])
  console.log(data, 'data')
  if (data.length === 0) {
    return <h1>data is loading.... wait</h1>
  }
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "20px",
      padding: "20px",
    }}>
      {data.map((item) => {
        return (
          <div style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
            backgroundColor: "white",
          }}>
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "contain",
              }}
            />
            <h2 style={{ fontSize: '16px', marginTop: '5px' }}>{item.title}</h2>
            <p style={{ fontWeight: "bold" }}>₹ {item.price}</p>
            <button
              style={{
                width: "100%",
                padding: "10px",
                border: "none",
                backgroundColor: "black",
                color: "white",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >Buy Now</button>
          </div>
        )
      })}
    </div>
  )
}
export default App