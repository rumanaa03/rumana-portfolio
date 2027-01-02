import { Lightbulb, Code2, BrainCircuit, BookOpen } from "lucide-react";

const highlights = [
    {
        icon: Lightbulb,
        title: "Innovation",
        description: "Exploring new technologies and ideas to create better solutions.",
    },
    {
        icon: Code2,
        title: "Engineering",
        description: "Building reliable applications with a focus on clean and effective solutions.",
    },
    {
        icon: BrainCircuit,
        title: "Intelligence",
        description: "Bringing AI capabilities into software to create smarter applications.",
    },
    {
        icon: BookOpen,
        title: "Continuous Learning",
        description: "Staying curious and continuously expanding my knowledge of emerging technologies.",
    },
];

export const About = () => {
    return (
        <section id="about" className="about-section py-32 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column */}
                    <div className="space-y-8">
                        <div className="animate-fade-in">
                            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                                About Me
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
                            Building software 
                            <span className="font-serif italic font-normal text-white">
                                {" "}
                                that thinks ahead.
                            </span>
                        </h2>

                        <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200 text-sm">
                            <p>
                                I'm a software developer with a strong interest in building technology that brings ideas to life. With a background in Artificial Intelligence and Machine Learning and professional experience at IBM, my journey has grown to encompass both software engineering and intelligent systems.
                            </p>
                            <p>
                                My work involves developing enterprise applications, integrating AI capabilities, and building solutions that combine different technologies to address real-world challenges. I'm particularly interested in the intersection of software development and artificial intelligence, and how they can come together to create smarter, more effective applications.
                            </p>
                            <p>
                                Outside of work, I enjoy exploring new projects, discovering interesting ideas, and keeping up with what's happening in technology.
                            </p>
                        </div>

                        <div className="glass rounded-2xl p-4 glow-border animate-fade-in animation-delay-300">
                            <p className="text-md font-medium italic text-foreground">
                                "I believe the best technology comes from combining thoughtful engineering with fresh ideas."
                            </p>
                        </div>
                    </div>

                    {/* Right Column - Hilights */}
                    <div className="grid sm:grid-cols-2 gap-6">
                        {highlights.map((item, idx) => (
                            <div
                                key={idx}
                                className="glass p-4 rounded-2xl animate-fade-in"
                                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
                            >
                                <div className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center mb-4 hover:bg-accent-blue/20">
                                    <item.icon className="w-6 h-6 text-accent-blue" />
                                </div>
                                <h3 className="text-md font-semibold mb-1 ">{item.title}</h3> 
                                <p className="text-xs text-muted-foreground ">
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