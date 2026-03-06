import React, { Component } from 'react'
// function App() {
//   // return <div>Hello, world!!</div>;
//   // const dom = <h1>Hi!</h1>;
  
//   // const greeting = "Hi, Tom!"
//   // const dom = <h1>{greeting}</h1>;
//   // return dom;

//   // return <input type="text" onClick={() => {console.log("I am clicked!")}} />;
//   // return <input type="text" onChange={() => {console.log("I am changing!")}} />;

//   return (
//       <React.Fragment>
//           <label htmlFor='bar'>bar</label>
//           <input type="text" onChange={() => {console.log("I am changing!")}} />;
//       </React.Fragment>
//   )
const App = () => {
  return (
    <div>
      <Cat />
      <Cat />
      <Cat />
      <Cat />
      <Cat />
    </div>
  )
}
const Cat = () => {
  return <div>Meow!</div>

}

  // return React.createElement(
  //   "h1",
  //   null,
  //   "Hello,world!x2"
  // );
// }

export default App;
