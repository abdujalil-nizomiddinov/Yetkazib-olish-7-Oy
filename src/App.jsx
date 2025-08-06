import { FaBarsProgress } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { TbBrandVercelFilled } from "react-icons/tb";

function App() {
  alert(
    "Bu Saytda '🔥' Qo'shilmagan Loyiha Bu Vazifalar, '🔥' Qo'shilgan Loyihalar Bu Oddiy Loyiha !!!"
  );
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Main />
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <nav className="bg-aqua text-black shadow-md px-10 py-8 max-[500px]:px-4 max-[500px]:py-4">
      <div className="max-w-[1440px] mx-auto flex justify-between items-center">
        <a
          href="https://t.me/n1zomiddinov_571"
          target="_blank"
          rel="noopener noreferrer"
          className="relative pb-1 outline-none cursor-pointer after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[aqua] after:transition-all after:duration-300 hover:after:left-0 hover:after:w-[105%] after:translate-x-[-3%] hover:after:bg-[aqua] hover:after:rounded-lg"
        >
          <div className="text-3xl font-bold tracking-[4px] max-[1400px]:text-xl max-[800px]:text-sm max-[800px]:tracking-[2px]">
            Abdualil Nizomiddinov
          </div>
        </a>
        <ul className="flex space-x-6 max-[900px]:space-x-4 font-semibold text-3xl tracking-[3px] max-[1400px]:text-xl max-[800px]:text-sm max-[800px]:space-x-2 max-[800px]:tracking-[1px] max-[500px]:hidden">
          {["Home", "About", "Contact"].map((item) => (
            <li
              key={item}
              className="relative pb-1 cursor-pointer after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[aqua] after:transition-all after:duration-300 hover:after:left-0 hover:after:w-[107%] after:translate-x-[-5%] hover:after:bg-[aqua] hover:after:rounded-lg"
            >
              {item}
            </li>
          ))}
        </ul>

        <FaBarsProgress className="hidden max-[500px]:block text-2xl" />
      </div>
    </nav>
  );
}

function Main() {
  return (
    <main className="flex-1 bg-black text-aqua p-8 py-30 max-[800px]:py-10">
      <h1 className="text-4xl font-bold text-center tracking-[2px] max-[1400px]:text-2xl max-[800px]:text-lg mb-20">
        Yetkazib olish 7-Oy Vazifa:
      </h1>
      <div className="grid grid-cols-3 gap-8 max-[1400px]:grid-cols-2 max-[800px]:grid-cols-1">
        {/* <--------------------------------------------------------------------------------------------------------------> */}
        <div className="flex flex-col gap-4 min-w-[300px] bg-black text-aqua p-4 rounded-xl border transition-all duration-200 ease-in-out hover:shadow-[inset_0px_0px_8px_aqua] hover:translate-y-[-8px]">
          <h2 className="text-xl font-bold mb-2 border-1 px-5 py-2 cursor-text rounded-lg transition-all duration-200 ease-out hover:shadow-[inset_0px_0px_8px_aqua]">
            7_Oy 2_Darslik Vazifasi !!!
          </h2>
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://github.com/abdujalil-nizomiddinov/7Oy-1Dars"
              target="_blank"
              rel="noopener noreferrer"
              className="outline-none focus-visible:shadow-[0px_0px_8px_aqua] rounded-lg"
            >
              <span className="flex items-center justify-center gap-2 text-lg border border-aqua px-5 py-1 rounded-lg transition-all duration-200 ease-out hover:shadow-[inset_0px_0px_8px_aqua] cursor-pointer">
                Github <FaGithub />
              </span>
            </a>
            <a
              href="https://7-oy-1-dars-gamma.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="outline-none focus-visible:shadow-[0px_0px_8px_aqua] rounded-lg"
            >
              <span className="flex items-center justify-center gap-2 text-lg border border-aqua px-5 py-1 rounded-lg transition-all duration-200 ease-out hover:shadow-[inset_0px_0px_8px_aqua] cursor-pointer">
                Vercel <TbBrandVercelFilled />
              </span>
            </a>
          </div>
        </div>
        {/* |------------------------------------------------------------------------------------------| */}
        <div className="flex flex-col gap-4 min-w-[300px] bg-black text-aqua p-4 rounded-xl border transition-all duration-200 ease-in-out hover:shadow-[inset_0px_0px_8px_aqua] hover:translate-y-[-8px]">
          <h2 className="text-xl font-bold mb-2 border-1 px-5 py-2 cursor-text rounded-lg transition-all duration-200 ease-out hover:shadow-[inset_0px_0px_8px_aqua]">
            Counter Project 🔥 !!!
          </h2>
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://github.com/abdujalil-nizomiddinov/Counter-Project"
              target="_blank"
              rel="noopener noreferrer"
              className="outline-none focus-visible:shadow-[0px_0px_8px_aqua] rounded-lg"
            >
              <span className="flex items-center justify-center gap-2 text-lg border border-aqua px-5 py-1 rounded-lg transition-all duration-200 ease-out hover:shadow-[inset_0px_0px_8px_aqua] cursor-pointer">
                Github <FaGithub />
              </span>
            </a>
            <a
              href="https://counter-project-w9w6-git-main-abdujalil-nizomiddinovs-projects.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="outline-none focus-visible:shadow-[0px_0px_8px_aqua] rounded-lg"
            >
              <span className="flex items-center justify-center gap-2 text-lg border border-aqua px-5 py-1 rounded-lg transition-all duration-200 ease-out hover:shadow-[inset_0px_0px_8px_aqua] cursor-pointer">
                Vercel <TbBrandVercelFilled />
              </span>
            </a>
          </div>
        </div>
        {/* <--------------------------------------------------------------------------------------------------------------> */}
      </div>
    </main>
  );
}

function Footer() {
  return (
    <footer className="bg-aqua text-black px-6 py-4 mt-8">
      <a
        href="https://t.me/n1zomiddinov_571"
        target="_blank"
        rel="noopener noreferrer"
        className="relative pb-1 outline-none cursor-pointer after:content-[''] after:absolute after:left-1/2 after:bottom-[-8px] after:h-[1.5px] after:w-0 after:bg-[aqua] after:transition-all after:duration-300 hover:after:left-0 hover:after:w-[50%] after:translate-x-[49%] hover:after:bg-[aqua] hover:after:rounded-lg"
      >
        <div className="max-w-7xl mx-auto text-center font-medium text-3xl max-[1400px]:text-xl max-[800px]:text-sm">
          &copy; {new Date().getFullYear()} My Website. All rights reserved.
        </div>
      </a>
    </footer>
  );
}

export default App;
