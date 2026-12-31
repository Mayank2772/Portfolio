import { ArrowUpRight } from "lucide-react";
import React from "react";
import { FaGithub } from "react-icons/fa";
import AnimatedBorderButton from "../components/AnimatedBorderButton";

const projects = [
  {
    title: "Gatekeeper",
    description:
      "A multi-tenant API gateway that allows users to configure API routes, rate limits, header rules, and idempotency policies. Built using a microservices architecture with centralized configuration and request analytics.",
    image: "/projects/Gatekeeper.png",
    tags: [
      "Java",
      "Spring Boot",
      "Microservices",
      "Kafka",
      "Redis",
      "PostgreSQL",
      "MongoDB",
      "React.js",
      "Docker",
    ],
    link: "https://gatekeeper-ten-lilac.vercel.app/login",
    github: "https://github.com/Mayank2772/GateKeeper",
  },
  {
    title: "Interview.ai",
    description:
      "An AI-powered interview preparation platform that generates personalized interview questions based on job roles, experience, and resumes. It includes coding practice, AI-based answer evaluation, performance reports, and interview history.",
    image: "/projects/InterviewAI.png",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "OpenRouter API",
    ],
    link: "https://interview-ai-six-zeta.vercel.app",
    github: "https://github.com/Mayank2772/AI-Interview",
  },
  {
    title: "CricInsight",
    description:
      "An IPL win probability prediction system that uses machine learning to estimate a team's chances of winning based on match conditions. Integrates SHAP to explain how different match factors influence the model's predictions.",
    image: "/projects/CricInsight.png",
    tags: ["Python", "Machine Learning", "SHAP", "Explainable AI"],
    link: null,
    github: "https://github.com/Mayank2772/IPL-Match-Win-Prediction-System-",
  },
  {
    title: "Imagify",
    description:
      "A full-stack image generation application that converts text prompts into images using an AI API. Includes user authentication, image downloads, and a responsive interface.",
    image: "/projects/Imagify.png",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "AI API"],
    link: "https://imagify-ai-studio.vercel.app",
    github: "https://github.com/Mayank2772/Imagify",
  },
  {
    title: "Virtual Keyboard",
    description:
      "A computer vision-based virtual keyboard that allows users to type using hand gestures through a webcam. Uses OpenCV and MediaPipe for real-time hand tracking and gesture recognition.",
    image: "/projects/virtual-keyboard.png",
    tags: ["Python", "OpenCV", "MediaPipe"],
    link: null,
    github: "https://github.com/Mayank2772/Virtual-Keyboard",
  },
  {
    title: "Blog Website",
    description:
      "A responsive blogging website featuring category-based articles, simple navigation, and a clean reading interface across different screen sizes.",
    image: "/projects/Blog-Website.png",
    tags: ["React.js", "Tailwind CSS", "JavaScript"],
    link: "https://mayankgarg-blog.vercel.app",
    github: "https://github.com/Mayank2772/Blog-Website",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* section header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animation-fade-in animation-delay-100 text-secondary-foreground">
            A few things
            <span className="font-serif italic font-normal text-white">
              {" "}
              I've built.
            </span>
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A collection of projects I've worked on while learning software
            development, exploring new technologies, and applying what I've
            learned to practical problems.
          </p>
        </div>

        {/* Project */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                {/* Overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <FaGithub className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-6">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1
                    group-hover:-translate-y-1 transition-all"
                  />
                </div>

                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300 cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <a
            href="https://github.com/Mayank2772"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AnimatedBorderButton>
              View All Projects
              <ArrowUpRight className="w-5 h-5" />
            </AnimatedBorderButton>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
