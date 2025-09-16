import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Users, BookOpen, Trophy, Calendar, ArrowRight } from 'lucide-react';
import heroImage from '@/assets/hero-college.jpg';

const Home = () => {
  const stats = [
    { number: '15,000+', label: 'Students', icon: Users },
    { number: '500+', label: 'Faculty', icon: GraduationCap },
    { number: '100+', label: 'Programs', icon: BookOpen },
    { number: '50+', label: 'Awards', icon: Trophy },
  ];

  const features = [
    {
      title: 'World-Class Faculty',
      description: 'Learn from industry experts and renowned professors who are leaders in their fields.',
      icon: GraduationCap,
    },
    {
      title: 'Modern Facilities',
      description: 'State-of-the-art laboratories, libraries, and technology to support your academic journey.',
      icon: BookOpen,
    },
    {
      title: 'Global Community',
      description: 'Join a diverse community of students from around the world, fostering cultural exchange.',
      icon: Users,
    },
  ];

  const news = [
    {
      title: 'New Engineering Building Opens',
      date: 'December 15, 2024',
      category: 'Campus News',
      description: 'State-of-the-art facilities now available for engineering students.',
    },
    {
      title: 'Research Grant Awarded',
      date: 'December 10, 2024',
      category: 'Research',
      description: '$2M grant received for renewable energy research program.',
    },
    {
      title: 'Spring Registration Open',
      date: 'December 5, 2024',
      category: 'Academics',
      description: 'Course registration for Spring 2025 semester is now live.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Apex College Campus"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="heading-xl mb-6">
            Shape Your Future at
            <span className="block text-accent">Apex College</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Discover excellence in education with world-class programs, innovative research, and a vibrant campus community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions">
              <Button size="lg" className="btn-hero">
                Apply Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/academics">
              <Button size="lg" variant="outline" className="btn-outline-hero">
                Explore Programs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-lg text-foreground mb-4">
              Why Choose Apex College?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience exceptional education that prepares you for success in a rapidly changing world.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="card-elegant text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* News & Events Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-lg text-foreground mb-4">
              Latest News & Events
            </h2>
            <p className="text-xl text-muted-foreground">
              Stay updated with what's happening at Apex College.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <Card key={index} className="card-elegant">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{item.category}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      {item.date}
                    </div>
                  </div>
                  <CardTitle className="text-xl leading-tight">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/events">
              <Button variant="outline" size="lg">
                View All News & Events
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="heading-lg text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of students who have transformed their lives through education at Apex College.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                Apply for Admission
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="btn-outline-hero">
                Schedule a Visit
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;