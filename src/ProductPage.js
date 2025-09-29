import React from 'react';
import'./ProductPage.css';

const ProductPage = () => {
  const product = {
    id: 1,
    name: 'Joystick',
    description: 'This is a Joystick that you will love!',
    price: 29.99,
    imageUrl: 'https://th.bing.com/th/id/OIP.Q1YdKs0qzMr4apB-MR3RHgHaD2?w=306&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
  };

  


  const handleAddToCart = () => {
    alert(`${product.name} added to cart!`);
  };

  return (
    <>
      <nav className='Header'>
        <ul  className="ulHeader">
          <li>
            <img
              src="https://th.bing.com/th/id/OIP.MB8ZvMuYsJZIUGqHrpNJCAHaE8?w=263&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
              alt="Joystick logo"
              width="30"
              height="20"
            />
          </li>
          <li>Home</li>
          <li>Joystick</li>
          <li>Joystick cover</li>
          <li>Joystick wires</li>
          <li>Joystick server</li>
        </ul>
      </nav>

      <div style={styles.container}>
        <h1>{product.name}</h1>
        <img src={product.imageUrl} alt={product.name} style={styles.image} />
        <p>{product.description}</p>
        <p style={styles.price}>${product.price.toFixed(2)}</p>
        <button onClick={handleAddToCart} style={styles.button}>
          Add to Cart
        </button>
      </div>
    </>
  );
};

const styles = {


  container: {
    maxWidth: 400,
    margin: '20px auto',
    padding: 20,
    border: '1px solid #efefefff',
    borderRadius: 8,
    fontFamily: 'TransformStreamDefaultController', // Changed to a valid font-family
  },

  image: {
    width: '100%',
    height: 'auto',
    marginBottom: 20,
  },
  price: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  button: {
    padding: '10px 20px',
    fontSize: 16,
    backgroundColor: '#007bff',
    border: 'none',
    borderRadius: 4,
    color: 'white',
    cursor: 'pointer',
  },
};

export default ProductPage;




// import React from 'react';

// // 1. User Card Functional Component
// // This component receives 'name', 'email', and 'age' as props.
// const UserCard = ({ name, email, age }) => {
//   return (
//     <div className="p-6 bg-white shadow-xl rounded-xl transition duration-300 hover:shadow-2xl transform hover:-translate-y-1 border border-indigo-100">
//       <div className="flex items-center space-x-4">
//         {/* Placeholder for an Avatar/Icon */}
//         <div className="flex-shrink-0 w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
//           {name ? name[0] : 'U'}
//         </div>
//         <div>
//           {/* Name Display */}
//           <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
          
//           {/* Email Display */}
//           <p className="text-sm text-indigo-600 font-medium">{email}</p>
//         </div>
//       </div>

//       <div className="mt-4 pt-4 border-t border-gray-100">
//         {/* Age Display */}
//         <p className="text-gray-600 text-sm">
//           <span className="font-semibold text-gray-700">Age:</span> {age} years old
//         </p>
//       </div>
//     </div>
//   );
// };

// // Sample data array
// const usersData = [
//   { id: 1, name: "Alice Johnson", email: "alice.j@example.com", age: 28 },
//   { id: 2, name: "Bob Smith", email: "bob.s@example.com", age: 34 },
//   { id: 3, name: "Charlie Brown", email: "c.brown@example.com", age: 22 },
//   { id: 4, name: "Diana Prince", email: "diana.p@example.com", age: 45 },
// ];

// // 2. Parent Component (App)
// // This component holds the data and renders the UserCard for each user.
// const App = () => {
//   return (
//     <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-sans">
//       <header className="mb-8 text-center">
//         <h1 className="text-4xl font-extrabold text-indigo-700 mb-2">User Directory</h1>
//         <p className="text-gray-500">
//           Mapping an array of data to reusable <code className='bg-indigo-100 p-1 rounded'>UserCard</code> components.
//         </p>
//       </header>

//       {/* Grid Layout for Responsiveness */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
//         {usersData.map((user) => (
//           // Key prop is essential for list rendering optimization in React
//           <UserCard
//             key={user.id}
//             name={user.name}
//             email={user.email}
//             age={user.age}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default App;