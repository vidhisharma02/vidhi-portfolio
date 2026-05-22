function Navbar() {

return (

<nav className="fixed top-0 w-full px-10 py-6 flex justify-between items-center bg-[#050816]/90 backdrop-blur-md z-50">

<h1 className="font-bold text-2xl">

Vidhi Sharma

</h1>

<div className="flex gap-8">

<a href="#about" className="hover:text-cyan-400">

About

</a>

<a href="#skills" className="hover:text-cyan-400">

Skills

</a>

<a href="#projects" className="hover:text-cyan-400">

Projects

</a>

<a href="#contact" className="hover:text-cyan-400">

Contact

</a>

</div>

</nav>

)

}

export default Navbar