import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import FormularioColor from "./components/FormularioColor";

function App() {

  return (
    <>
      <Navbar></Navbar>
      <main className="grow container mx-auto my-5">
        <FormularioColor></FormularioColor>
      </main>
      <Footer></Footer>
    </>
  )
}

export default App
