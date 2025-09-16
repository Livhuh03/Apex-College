import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Computer, 
  Stethoscope, 
  Calculator, 
  Palette, 
  Gavel, 
  Building, 
  Users, 
  BookOpen,
  Award,
  Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Academics = () => {
  const programs = [
    {
      icon: Computer,
      title: 'Computer Science & Technology',
      description: 'Cutting-edge programs in software development, AI, cybersecurity, and data science.',
      degree: 'Bachelor\'s & Master\'s',
      duration: '4 Years / 2 Years',
      students: '2,500+',
      featured: true
    },
    {
      icon: Stethoscope,
      title: 'Health Sciences',
      description: 'Comprehensive medical and healthcare programs including nursing, pharmacy, and medicine.',
      degree: 'Bachelor\'s & Master\'s',
      duration: '4-6 Years',
      students: '1,800+',
      featured: true
    },
    {
      icon: Calculator,
      title: 'Engineering',
      description: 'Civil, mechanical, electrical, and chemical engineering with hands-on learning.',
      degree: 'Bachelor\'s & Master\'s',
      duration: '4 Years / 2 Years',
      students: '3,200+',
      featured: false
    },
    {
      icon: Building,
      title: 'Business Administration',
      description: 'MBA and undergraduate business programs focusing on leadership and innovation.',
      degree: 'Bachelor\'s & Master\'s',
      duration: '4 Years / 2 Years',
      students: '2,100+',
      featured: false
    },
    {
      icon: Palette,
      title: 'Arts & Design',
      description: 'Creative programs in fine arts, graphic design, and digital media production.',
      degree: 'Bachelor\'s & Master\'s',
      duration: '4 Years / 2 Years',
      students: '900+',
      featured: false
    },
    {
      icon: Gavel,
      title: 'Law & Legal Studies',
      description: 'Comprehensive legal education with focus on contemporary legal challenges.',
      degree: 'Bachelor\'s & Juris Doctor',
      duration: '4 Years / 3 Years',
      students: '800+',
      featured: false
    }
  ];

  const departments = [
    {
      name: 'School of Technology',
      programs: ['Computer Science', 'Information Technology', 'Cybersecurity', 'Data Science'],
      faculty: 85,
      research: 'AI & Machine Learning'
    },
    {
      name: 'School of Engineering',
      programs: ['Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering'],
      faculty: 92,
      research: 'Sustainable Technology'
    },
    {
      name: 'School of Health Sciences',
      programs: ['Medicine', 'Nursing', 'Pharmacy', 'Public Health'],
      faculty: 78,
      research: 'Medical Innovation'
    },
    {
      name: 'School of Business',
      programs: ['Business Administration', 'Finance', 'Marketing', 'Entrepreneurship'],
      faculty: 65,
      research: 'Digital Business'
    }
  ];

  const facultyHighlights = [
    {
      stat: '98%',
      label: 'Faculty with Advanced Degrees',
      description: 'PhD and terminal degrees'
    },
    {
      stat: '15:1',
      label: 'Student-Faculty Ratio',
      description: 'Personalized attention'
    },
    {
      stat: '250+',
      label: 'Research Publications',
      description: 'Annual peer-reviewed articles'
    },
    {
      stat: '$50M',
      label: 'Research Grants',
      description: 'Active funding portfolio'
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="text-center mb-20">
          <h1 className="heading-xl text-foreground mb-6">
            Academic Programs
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover world-class education across diverse disciplines designed to prepare you 
            for success in an ever-evolving global landscape.
          </p>
        </section>

        {/* Featured Programs */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-foreground mb-4">Featured Programs</h2>
            <p className="text-xl text-muted-foreground">
              Our most popular and innovative academic offerings.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {programs.filter(program => program.featured).map((program, index) => (
              <Card key={index} className="card-elegant">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <program.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{program.title}</CardTitle>
                        <Badge variant="secondary" className="bg-accent text-accent-foreground mt-2">
                          Featured
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-base">
                    {program.description}
                  </CardDescription>
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Award className="h-4 w-4 text-primary mr-1" />
                      </div>
                      <div className="text-sm font-medium text-foreground">{program.degree}</div>
                      <div className="text-xs text-muted-foreground">Degree Level</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Clock className="h-4 w-4 text-primary mr-1" />
                      </div>
                      <div className="text-sm font-medium text-foreground">{program.duration}</div>
                      <div className="text-xs text-muted-foreground">Duration</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Users className="h-4 w-4 text-primary mr-1" />
                      </div>
                      <div className="text-sm font-medium text-foreground">{program.students}</div>
                      <div className="text-xs text-muted-foreground">Students</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* All Programs */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-foreground mb-4">All Academic Programs</h2>
            <p className="text-xl text-muted-foreground">
              Explore our comprehensive range of undergraduate and graduate programs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <Card key={index} className="card-elegant">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <program.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{program.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <CardDescription className="text-sm">
                    {program.description}
                  </CardDescription>
                  <div className="space-y-2 pt-3 border-t">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Degree:</span>
                      <span className="font-medium">{program.degree}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium">{program.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Students:</span>
                      <span className="font-medium text-primary">{program.students}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Departments */}
        <section id="departments" className="mb-20">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-foreground mb-4">Academic Departments</h2>
            <p className="text-xl text-muted-foreground">
              Our schools and departments offer specialized expertise and focused learning.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {departments.map((dept, index) => (
              <Card key={index} className="card-elegant">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{dept.name}</CardTitle>
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2 text-foreground">Programs Offered:</h4>
                    <div className="flex flex-wrap gap-2">
                      {dept.programs.map((program, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {program}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <div className="text-2xl font-bold text-primary">{dept.faculty}</div>
                      <div className="text-sm text-muted-foreground">Faculty Members</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{dept.research}</div>
                      <div className="text-sm text-muted-foreground">Research Focus</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Faculty Excellence */}
        <section id="faculty" className="mb-20">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-foreground mb-4">Faculty Excellence</h2>
            <p className="text-xl text-muted-foreground">
              Learn from world-renowned experts and dedicated educators.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {facultyHighlights.map((highlight, index) => (
              <Card key={index} className="card-elegant text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {highlight.stat}
                  </div>
                  <div className="font-medium text-foreground mb-1">
                    {highlight.label}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {highlight.description}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="card-elegant hero-gradient">
            <CardContent className="p-12">
              <h2 className="heading-md text-white mb-6">
                Ready to Begin Your Academic Journey?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Explore our admission requirements and start your application to join our 
                community of learners and innovators.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/admissions">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                    Apply Now
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="btn-outline-hero">
                    Contact Admissions
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Academics;