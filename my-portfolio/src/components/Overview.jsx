export default function Overview() {
  return (
    <section
      id="overview"
      className="bg-black text-white px-6 py-16"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <h2 className="text-3xl font-bold mb-10">
          Overview
        </h2>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Project Highlight Card */}
          <div className="relative rounded-xl border border-green-500 p-6 bg-black/40 backdrop-blur">
            <div className="absolute inset-0 blur-2xl bg-green-500/10 -z-10"></div>

            <h3 className="text-xl font-semibold mb-4">
              Project Highlight
            </h3>

            <p className="text-lg text-green-400 font-medium">
              AI Healthcare Assistant
            </p>

            <p className="mt-3 text-gray-400">
              A multi-modal AI-powered platform for interpreting
              medical data, identifying risk trends, and providing
              explainable health insights.
            </p>

            {/* Tech Stack */}
            <div className="mt-4 flex flex-wrap gap-2">
              {["Python", "Machine Learning", "FastAPI", "React", "MongoDB"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm rounded-full border border-green-500 text-green-400"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>

            {/* Link */}
            <a
              href="#projects"
              className="inline-block mt-6 text-green-400 hover:underline"
            >
              View Project →
            </a>
          </div>

          {/* Experience Overview Card */}
          <div className="relative rounded-xl border border-green-500 p-6 bg-black/40 backdrop-blur">
            <div className="absolute inset-0 blur-2xl bg-green-500/10 -z-10"></div>

            <h3 className="text-xl font-semibold mb-4">
              Experience Overview
            </h3>

            <p className="text-lg text-green-400 font-medium">
              AI / ML Intern
            </p>

            <p className="text-gray-300">
              Research & Development
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Jan 2025 – Present · India
            </p>

            <p className="mt-4 text-gray-400">
              Working on applied machine learning projects,
              data analysis pipelines, and backend integration
              for real-world AI systems.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
