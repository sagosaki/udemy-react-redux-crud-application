import PropTypes from 'prop-types';


const User = ({ name, age = 1 }) => {
  return <div>Hi, I am {name}, and {age} years Old!</div>

}
User.propTypes = {
  // name: PropTypes.string
  name: PropTypes.string.isRequired, // nameは文字列で、必須
  age: PropTypes.number              // ageは数値  
}
// const App = () => {
//   const profiles = [
//     {name:"Taro", age:10},
//     {name:"Hanako", age:5},
//     {age:"xx"}
//   ];
//   return (
//     <div>
//         {profiles.map((profile, index) => (
//           <User name={profile.name} age={profile.age} key={index}/>
//         ))}
//     </div>
//   );
// };
const App = () => {
  return (
    <div>
      {/* 1. name が数値(型エラー) 2. age が文字列(型エラー) */}
      <User name={12345} age={[1,2,3]} />
    </div>
  );
};

export default App;
