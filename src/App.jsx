import Navbar from "./Web-Courses/Nav"
import Hero from "./Web-Courses/Hero"
import Footer from "./Web-Courses/Footer"
import Course from "./Web-Courses/Course"
import "./App.css"
function App() {
  return (
    <div>
       <Navbar />
       <Hero />
      <div className="main">
        <Course img="js.jpg" head="Java Full Stack" duc="3 Month" sess="200" topic = "25" />
        <Course img="py.png" head="Python Full Stack" duc="5 Month" sess="200" topic = "30"  />
        <Course img="php.jpg" head="Php Full Stack" duc="2 Month" sess="200" topic = "20"  />
        <Course img="react.webp" head="React Full Stack" duc="2.5 Month" sess="200" topic = "25"  />
      </div>
 
      <Footer />
    </div>
  )
}
export default App
