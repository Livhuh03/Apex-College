import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Target, Eye, Award, Users2, BookOpen } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: GraduationCap,
      title: 'Excellence',
      description: 'Commitment to the highest standards in education, research, and service.'
    },
    {
      icon: Users2,
      title: 'Diversity',
      description: 'Embracing different perspectives and backgrounds to enrich our community.'
    },
    {
      icon: BookOpen,
      title: 'Innovation',
      description: 'Fostering creativity and forward-thinking in all our endeavors.'
    },
    {
      icon: Target,
      title: 'Integrity',
      description: 'Maintaining ethical standards and transparency in everything we do.'
    }
  ];

  const achievements = [
    {
      year: '2024',
      title: 'Top 50 National Ranking',
      description: 'Recognized among the top 50 colleges nationwide for academic excellence.'
    },
    {
      year: '2023',
      title: 'Research Excellence Award',
      description: 'Received national recognition for groundbreaking research initiatives.'
    },
    {
      year: '2022',
      title: 'Sustainability Champion',
      description: 'Awarded for outstanding commitment to environmental sustainability.'
    }
  ];

  const leadership = [
    {
      name: 'Dr. Sarah Johnson',
      position: 'President',
      credentials: 'Ph.D. in Educational Leadership',
      description: 'Leading Apex College with 20+ years of experience in higher education.'
    },
    {
      name: 'Prof. Michael Chen',
      position: 'Vice President Academic Affairs',
      credentials: 'Ph.D. in Computer Science',
      description: 'Overseeing academic programs and curriculum development.'
    },
    {
      name: 'Dr. Emily Rodriguez',
      position: 'Dean of Student Affairs',
      credentials: 'Ph.D. in Psychology',
      description: 'Dedicated to student success and campus community building.'
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="text-center mb-20">
          <h1 className="heading-xl text-foreground mb-6">
            About Apex College
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Since our founding in 1965, Apex College has been dedicated to providing exceptional 
            higher education that transforms lives and shapes the future of our global community.
          </p>
        </section>

        {/* Our Story */}
        <section className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Apex College was founded with a bold vision: to create an institution where 
                  academic excellence meets real-world impact. What started as a small liberal 
                  arts college has grown into a comprehensive university serving over 15,000 
                  students from around the world.
                </p>
                <p>
                  Our commitment to innovation in education has led us to develop cutting-edge 
                  programs that prepare students for the challenges of tomorrow. From our 
                  state-of-the-art research facilities to our vibrant campus life, everything 
                  we do is designed to foster learning, growth, and discovery.
                </p>
                <p>
                  Today, Apex College stands as a beacon of educational excellence, known for 
                  our distinguished faculty, groundbreaking research, and the success of our 
                  graduates who go on to become leaders in their fields.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <Card className="card-elegant">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">58</div>
                    <div className="text-sm text-muted-foreground">Years of Excellence</div>
                  </CardContent>
                </Card>
                <Card className="card-elegant">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">95%</div>
                    <div className="text-sm text-muted-foreground">Graduate Employment Rate</div>
                  </CardContent>
                </Card>
              </div>
              <div className="space-y-4 mt-8">
                <Card className="card-elegant">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">50+</div>
                    <div className="text-sm text-muted-foreground">Countries Represented</div>
                  </CardContent>
                </Card>
                <Card className="card-elegant">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">$100M</div>
                    <div className="text-sm text-muted-foreground">Annual Research Funding</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-20">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="card-elegant">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-center">
                  To provide transformative educational experiences that empower students to become 
                  innovative leaders, critical thinkers, and engaged global citizens who make 
                  positive contributions to society.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="card-elegant">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-center">
                  To be a globally recognized institution of higher learning that shapes the future 
                  through excellence in education, groundbreaking research, and meaningful 
                  community engagement.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-foreground mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do at Apex College.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="card-elegant text-center">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-foreground mb-4">Recent Achievements</h2>
            <p className="text-xl text-muted-foreground">
              Recognition of our commitment to excellence and innovation.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="card-elegant">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-primary text-primary-foreground">
                      {achievement.year}
                    </Badge>
                    <Award className="h-5 w-5 text-accent" />
                  </div>
                  <CardTitle className="text-xl">{achievement.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {achievement.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Leadership */}
        <section id="leadership">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-foreground mb-4">Leadership Team</h2>
            <p className="text-xl text-muted-foreground">
              Meet the visionary leaders guiding Apex College into the future.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <Card key={index} className="card-elegant text-center">
                <CardHeader>
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users2 className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{leader.name}</CardTitle>
                  <Badge variant="outline">{leader.position}</Badge>
                  <CardDescription className="text-sm font-medium text-primary mt-2">
                    {leader.credentials}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {leader.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;