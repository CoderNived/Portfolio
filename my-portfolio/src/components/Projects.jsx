export default function Projects() {
  const projects = [
    {
      title: "AI Healthcare Assistant",
      description:
        "A multi-modal AI platform that interprets medical data, detects risk trends, and provides explainable insights.",
      tech: ["Python", "Machine Learning", "FastAPI", "React", "MongoDB"],
      code: "#",
      live: "#",
    },
    {
      title: "Hand Gesture Controlled Drone",
      description:
        "A computer vision–based system to control a drone using real-time hand gesture recognition.",
      tech: ["Python", "OpenCV", "CNN", "Embedded Systems"],
      code: "#",
      live: "#",
    },
    {
      title: "ECG Signal Classification",
      description:
        "Deep learning–based ECG signal analysis for detecting abnormal heart rhythms.",
      tech: ["Python", "TensorFlow", "CNN", "Signal Processing"],
      code: "#",
      live: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-black text-white px-6 py-20"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <h2 className="text-3xl font-bold mb-10">
          Projects
        </h2>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative rounded-xl border border-green-500 p-6 bg-black/40 backdrop-blur hover:scale-[1.02] transition"
            >
              <div className="absolute inset-0 blur-2xl bg-green-500/10 -z-10"></div>

              <h3 className="text-xl font-semibold mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-4">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm rounded-full border border-green-500 text-green-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
                <a
                  href={project.code}
                  className="text-green-400 hover:underline"
                >
                  Code →
                </a>
                <a
                  href={project.live}
                  className="text-green-400 hover:underline"
                >
                  Live →
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
