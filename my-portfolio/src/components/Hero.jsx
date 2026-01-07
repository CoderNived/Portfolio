export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-green-400 px-6 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Top Row */}
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="h-20 w-20 rounded-full border border-green-500 flex items-center justify-center">
            <span className="text-2xl font-bold">NS</span>
          </div>

          {/* Status */}
          <span className="flex items-center gap-2 px-4 py-1 rounded-full border border-green-500 text-sm">
        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
        Open to Work
</span>

        </div>

        {/* Main Content */}
        <div className="mt-10 grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left */}
          <div>
            <p className="text-green-500 mb-2">@nived-shenoy</p>

            <h1 className="text-5xl md:text-6xl font-extrabold text-white">
              Nived Shenoy
            </h1>

            <p className="mt-4 text-xl text-green-400">
              AI / ML Engineer & Backend Developer
            </p>

            <p className="mt-4 text-gray-400 max-w-xl">
              Building intelligent systems, scalable backends, and
              real-world AI-powered applications.
            </p>

            <div className="mt-8 flex gap-4">
             <a
  href="#contact"
  className="px-6 py-3 rounded-lg border border-green-500 
  hover:bg-green-500 hover:text-black 
  transition shadow-[0_0_20px_rgba(34,197,94,0.2)]"
>
  Send Mail
</a>


              <a
                href="#"
                className="px-6 py-3 rounded-lg border border-green-500 hover:bg-green-500 hover:text-black transition"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Right Glow Card */}
          <div className="relative rounded-xl border border-green-500 p-6 bg-black/40 backdrop-blur">
            <div className="absolute inset-0 blur-2xl bg-green-500/10 -z-10"></div>

            <h3 className="text-white text-xl font-semibold">
              Software Developer & Problem Solver
            </h3>

            <p className="mt-4 text-gray-400">
              Passionate about solving real-world problems using
              Machine Learning, Backend Engineering, and modern web
              technologies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

