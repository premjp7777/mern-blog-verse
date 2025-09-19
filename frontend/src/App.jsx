import NavBar from "./NavBar"
import SignUp from "./SignUp"

function App() {

  //main :justify-content
  //cross : items-
  return (
    <div className="flex border-4 justify-evenly hover:bg-yellow-400 min-h-screen items-center">
      {/* <NavBar />
      <SignUp /> */}
      <p className=" hover:text-blue-500 text-red-800 text-5xl font-semibold border-2 p-5 w-[300px]   bg-gray-200 shadow-lg">Hello World</p>
      <p className="text-red-800 text-5xl font-semibold border-2 p-5  w-[300px]  bg-gray-200 shadow-lg">Hello World</p>
      <p className="text-red-800 text-5xl font-semibold border-2 p-5  w-[300px]  bg-gray-200 shadow-lg">Hello World</p>
      <p className="text-red-800 text-5xl font-semibold border-2 p-5  w-[300px]  bg-gray-200 shadow-lg">Hello World</p>
    </div>
  )
}

//xs sm md lg xl 2xl 3xl

export default App
