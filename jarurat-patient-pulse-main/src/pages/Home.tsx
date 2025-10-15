import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Activity, Heart, Shield } from "lucide-react";
import Layout from "@/components/Layout";

const Home = () => {
  const features = [
    {
      icon: Users,
      title: "Patient Management",
      description: "Efficiently manage and track all patient records in one secure location."
    },
    {
      icon: Activity,
      title: "Health Monitoring",
      description: "Track patient health metrics and medical history with ease."
    },
    {
      icon: Heart,
      title: "Care Coordination",
      description: "Streamline communication and care delivery for better outcomes."
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      description: "Enterprise-grade security ensuring patient data protection."
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
            <span className="text-sm font-medium bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Modern Healthcare Management
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Welcome to Jarurat Care
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            A comprehensive patient records management system designed to streamline healthcare delivery and improve patient outcomes.
          </p>
          
          <div className="flex gap-4 justify-center">
            <Link to="/patients">
              <Button size="lg" className="gap-2">
                <Users className="h-5 w-5" />
                View Patients
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Grid */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-10">Key Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-none shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent mb-4">
                      <Icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center rounded-2xl bg-gradient-to-r from-primary to-accent p-12">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-primary-foreground/90 mb-6 max-w-lg mx-auto">
            Access your patient dashboard and start managing records efficiently today.
          </p>
          <Link to="/patients">
            <Button size="lg" variant="secondary">
              Access Dashboard
            </Button>
          </Link>
        </section>
      </div>
    </Layout>
  );
};

export default Home;
