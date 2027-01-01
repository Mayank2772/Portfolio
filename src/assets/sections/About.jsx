import { Book, Code2, Lightbulb, RocketIcon, Users } from "lucide-react";
import React from "react";

const highlights = [
  {
    icon: Code2,
    title: "Backend Development",
    description:
      "Building backend applications and REST APIs using Java, Spring Boot, Node.js, and databases. ",
  },
  {
    icon: RocketIcon,
    title: "Full Stack Development",
    description:
      "Developing web applications using React, Express.js, MongoDB, and other web technologies.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Practicing Data Structures & Algorithms to strengthen logical thinking and coding skills.",
  },
  {
    icon: Book,
    title: "Continuous Learning",
    description:
      "Exploring microservices, system design, Docker, and cloud deployment through hands-on projects.",
  },
];
const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* left column */}
          <div className="space-y-6 md:space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Turning ideas into,
              <span className="font-serif italic font-normal text-white">
                {" "}
                working software.
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                Hi, I'm Mayank Garg, a Computer Science Engineering student at
                Thapar University, Patiala. I completed my diploma in Computer
                Science from Thapar Polytechnic College, where my interest in
                programming and software development began.
              </p>
              <p>
                I enjoy building web applications and understanding how things
                work behind the scenes. Over time, I've worked with the MERN
                stack and Java Spring Boot, which has helped me develop a
                growing interest in backend development.
              </p>
              <p>
                Through my projects, I've explored REST APIs, databases,
                microservices, and application deployment. I enjoy learning new
                technologies by implementing them in practical projects.
              </p>
            </div>
            <div className="glass rounded-2xl p-5 md:p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                “I enjoy learning how things work and putting that knowledge
                into practice.”
              </p>
            </div>
          </div>
          {/* Right column */}
          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-5 md:p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
