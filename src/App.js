// import logo from './logo3.svg';
import './App.css';
import { createContext , useContext, useState } from 'react';
// import Fromval from './Formval';
// import Childa from './Childa';
// import Childb from './Childb';
// import Formval from './Formval';
//import Header from './Header';
//export const UserContext = createContext();

//this code updated from vs code to bitbucket

import ProductCart from './Product/ProductCart';
import { Cart } from './Product/Cart';
// import ProductPage from './ProductPage';
import './index.js';
import {Provider} from 'react-redux';
import {Store} from './StoreRedux.js';
import ChildrenForRedux from './ChildrenForRedux.js';

//import form is ready to use

function App() {

// const [userName]=useState({

//   coll :"store",
//   coll2:"ipad",
//   });


  
  return (
    <>
  <div  classNmae={1 && 'drak'}>
    {/* <ProductPage/> */}
    <Provider  store={Store}>
      <ChildrenForRedux/>
        {/* <ProductCart />
        <Cart/> */}
        {/* <Header/> */}
        </Provider>
       
     </div>

     </>
  );
}

export default App;
{/* <UserContext.Provider value={userName}> */}
        {/* <Fromval/> */}
           {/* <Childb/> */}
        {/* <Childa/> */}
{/* </UserContext.Provider> */}