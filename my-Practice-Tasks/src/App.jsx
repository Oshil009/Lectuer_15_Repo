import './App.css'
import Card from './Components/Card';
import Footer from './Components/Footer';
import Header from './Components/Header';
function App() {
  const students =["ali","ezz","ismal"];
  
  return (
    <div>
      <Header/>
      <Card students={students}/>
      <Footer/>
    </div>
  )
}

export default App
