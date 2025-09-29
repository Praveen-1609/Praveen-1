import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const ChildrenForRedux = () => {
  const products = [
    {id: 1, name: "HP", price: 45000},
    {id: 2, name: "DELL", price: 56000},
    {id: 3, name: "ACER", price: 38000}
  ]



  const count = useSelector((state) => state.count)
  const dispatch = useDispatch()

  return (
    <>
    <center>
      <h1> Product name </h1>
      {products.map((item) => (
        <div key={item.id}>
          <h1>{item.name}</h1>
          <h1>{item.price}</h1>
          <button onClick={() => dispatch({type: "INCRE", product: item})}>INCREMENT</button>
          <br></br>
          <br></br>
          <button onClick={()=>dispatch({type :"DECRE",product:item})}>DECTEMENT</button>

        </div>
      ))}
      <h1>the product are listed</h1>
      {count.map((i)=>{return <div key={i.id}><h1>{i.name}{i.price}</h1></div>})}
      </center>
    </>
  )
}

export default ChildrenForRedux;