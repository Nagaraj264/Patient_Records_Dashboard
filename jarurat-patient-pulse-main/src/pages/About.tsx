import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Award } from "lucide-react";

const About = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              About Jarurat Care
            </h1>
            <p className="text-xl text-muted-foreground">
              Transforming healthcare through innovative patient management solutions
            </p>
          </div>

          <div className="mb-12">
            <Card className="border-none shadow-[var(--shadow-card)]">
              <CardContent className="p-8">
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Jarurat Care is a modern patient records management system designed to streamline healthcare delivery 
                  and improve patient outcomes. Our platform empowers healthcare providers with the tools they need to 
                  deliver exceptional care.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Built with cutting-edge technology, we prioritize security, efficiency, and user experience to ensure 
                  that healthcare professionals can focus on what matters most – their patients.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="border-none shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent mb-4">
                  <Target className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Our Mission</h3>
                <p className="text-sm text-muted-foreground">
                  To revolutionize patient care through innovative technology and seamless healthcare management solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent mb-4">
                  <Eye className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Our Vision</h3>
                <p className="text-sm text-muted-foreground">
                  To become the leading healthcare management platform that connects patients and providers globally.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent mb-4">
                  <Award className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Our Values</h3>
                <p className="text-sm text-muted-foreground">
                  Excellence, integrity, innovation, and compassion drive everything we do for better healthcare.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-[var(--shadow-card)] bg-gradient-to-r from-primary to-accent">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-primary-foreground mb-3">
                Technical Implementation
              </h2>
              <p className="text-primary-foreground/90 mb-4">
                This dashboard was built with modern web technologies:
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {["React", "TypeScript", "Tailwind CSS", "React Router", "React Hooks"].map((tech) => (
                  <span key={tech} className="px-4 py-2 bg-white/20 rounded-full text-sm font-medium text-primary-foreground">
                    {tech}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default About;
