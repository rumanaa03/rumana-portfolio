import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

export const projects = [
  {
    title: "Real-Time Handwritten Kannada Character Recognition",
    description:
      "A computer vision system capable of classifying 40+ handwritten Kannada digits and alphabets in real time with over 93% accuracy across CNN, SVM, and KNN models.",
    image: "/projects/project1.png",
    tags: ["Computer Vision", "OpenCV", "TensorFlow", "CNN", "Python"],
    github: "https://github.com/rumanaa03/RealTime-Handwritten-Kannada-Character-Recognition",
  },
  {
    title: "Attendance Surveillance System using CNN",
    description:
      "An automated face-recognition attendance tracker powered by MTCNN and FaceNet transfer learning, achieving 87.5% accuracy with a Tkinter desktop UI for reporting.",
    image: "/projects/project2.png",
    tags: ["MTCNN", "FaceNet", "Transfer Learning", "Tkinter", "Python"],
    github: "https://github.com/rumanaa03/Attendance-Surveillance-System-using-CNN",
  },
  {
    title: "Text-to-Speech & Speech-to-Text with NLP Insights",
    description:
      "A desktop speech utility featuring customizable voice selection, speed controls, audio export, and real-time NLP analytics including sentiment analysis and word/sentence metrics.",
    image: "/projects/project3.png",
    tags: ["Python", "NLP", "SpeechRecognition", "Pyttsx3", "Tkinter"],
    github: "https://github.com/rumanaa03/Text2Speech-and-Speech2Text",
  },
  {
    title: "Leaf Disease Detection & Cure using Deep Learning",
    description:
      "A CNN-based plant pathology model built with MobileNet transfer learning to classify 38 healthy and diseased leaf categories and recommend actionable cures.",
    image: "/projects/project4.png",
    tags: ["Deep Learning", "CNN", "MobileNet", "TensorFlow", "Computer Vision"],
    github: "https://github.com/rumanaa03/Leaf-Disease-Detection-and-Cure-using-Deep-Learning",
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="projects-section py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-highlight text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-3xl md:text-4xl mt-4 mb-6 animate-fade-in animation-delay-100 font-normal text-white ">
            Projects driven by 
            <span className="text-highlight font-serif italic font-bold">
              {" "}
              curiosity.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200 text-sm">
            A collection of projects I've built while exploring different technologies, experimenting with ideas, and growing my skills in software development and AI.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-20">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glow-border glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {/* <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a> */}
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-highlight/60 hover:text-background transition-all"
                  >
                    <FaGithub className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-semibold transition-colors">
                    {project.title}
                  </h3>
                  {/* <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-highlight
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  /> */}
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-highlight/35 text-muted-foreground/60 hover:border-highlight/50 hover:text-highlight transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500 flex justify-center">
          <AnimatedBorderButton>
            <a href="https://github.com/rumanaa03">View All Projects</a>
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};