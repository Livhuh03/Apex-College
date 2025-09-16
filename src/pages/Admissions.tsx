import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText,
  Calendar,
  DollarSign,
  CheckCircle,
  Clock,
  Users,
  GraduationCap,
  BookOpen,
  Award,
  Download
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Admissions = () => {
  const requirements = {
    undergraduate: [
      'High School Diploma or equivalent',
      'Minimum GPA of 3.0',
      'SAT (1200+) or ACT (26+) scores',
      'Two letters of recommendation',
      'Personal statement essay',
      'Official transcripts'
    ],
    graduate: [
      'Bachelor\'s degree from accredited institution',
      'Minimum GPA of 3.5',
      'GRE or GMAT scores (program dependent)',
      'Three letters of recommendation',
      'Statement of purpose',
      'Professional resume/CV'
    ]
  };

  const deadlines = [
    {
      term: 'Fall 2025',
      earlyAction: 'November 15, 2024',
      regularDecision: 'January 15, 2025',
      notification: 'March 15, 2025'
    },
    {
      term: 'Spring 2025',
      earlyAction: 'August 15, 2024',
      regularDecision: 'October 1, 2024',
      notification: 'November 15, 2024'
    }
  ];

  const tuitionFees = {
    undergraduate: {
      tuition: '$24,500',
      housing: '$12,800',
      meals: '$5,200',
      fees: '$1,800',
      total: '$44,300'
    },
    graduate: {
      tuition: '$28,900',
      housing: '$12,800',
      meals: '$5,200',
      fees: '$2,100',
      total: '$49,000'
    }
  };

  const scholarships = [
    {
      name: 'Presidential Scholarship',
      amount: 'Full Tuition',
      criteria: 'Academic excellence (GPA 3.8+, SAT 1450+)',
      renewable: true
    },
    {
      name: 'Dean\'s Merit Award',
      amount: '$15,000/year',
      criteria: 'Strong academic performance (GPA 3.5+)',
      renewable: true
    },
    {
      name: 'Community Leadership Grant',
      amount: '$8,000/year',
      criteria: 'Demonstrated leadership and community service',
      renewable: false
    },
    {
      name: 'STEM Excellence Scholarship',
      amount: '$12,000/year',
      criteria: 'STEM program enrollment with strong academics',
      renewable: true
    }
  ];

  const applicationSteps = [
    {
      step: 1,
      title: 'Submit Application',
      description: 'Complete online application with personal information and academic history.'
    },
    {
      step: 2,
      title: 'Submit Documents',
      description: 'Upload transcripts, test scores, and letters of recommendation.'
    },
    {
      step: 3,
      title: 'Application Review',
      description: 'Admissions committee reviews your complete application package.'
    },
    {
      step: 4,
      title: 'Decision Notification',
      description: 'Receive admission decision and financial aid information.'
    },
    {
      step: 5,
      title: 'Enrollment Confirmation',
      description: 'Submit enrollment deposit and register for orientation.'
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="text-center mb-20">
          <h1 className="heading-xl text-foreground mb-6">
            Admissions
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Start your journey at Apex College. We're here to guide you through every step 
            of the application process and help you become part of our vibrant community.
          </p>
        </section>

        {/* Quick Stats */}
        <section className="mb-20">
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="card-elegant text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">45%</div>
                <div className="text-sm text-muted-foreground">Acceptance Rate</div>
              </CardContent>
            </Card>
            <Card className="card-elegant text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">15,000+</div>
                <div className="text-sm text-muted-foreground">Total Students</div>
              </CardContent>
            </Card>
            <Card className="card-elegant text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">$50M</div>
                <div className="text-sm text-muted-foreground">Financial Aid</div>
              </CardContent>
            </Card>
            <Card className="card-elegant text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">100+</div>
                <div className="text-sm text-muted-foreground">Programs</div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Application Process */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-foreground mb-4">Application Process</h2>
            <p className="text-xl text-muted-foreground">
              Follow these simple steps to apply to Apex College.
            </p>
          </div>
          
          <div className="grid md:grid-cols-5 gap-6">
            {applicationSteps.map((step, index) => (
              <Card key={index} className="card-elegant text-center">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg">
                    {step.step}
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    {step.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Requirements & Deadlines */}
        <section className="mb-20">
          <Tabs defaultValue="requirements" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="requirements">Requirements</TabsTrigger>
              <TabsTrigger value="deadlines">Deadlines</TabsTrigger>
              <TabsTrigger value="fees">Tuition & Fees</TabsTrigger>
            </TabsList>
            
            <TabsContent value="requirements" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="card-elegant">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <GraduationCap className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-xl">Undergraduate Requirements</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {requirements.undergraduate.map((req, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="card-elegant">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-xl">Graduate Requirements</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {requirements.graduate.map((req, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="deadlines" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                {deadlines.map((deadline, index) => (
                  <Card key={index} className="card-elegant">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-xl">{deadline.term}</CardTitle>
                        <Badge variant="secondary">{deadline.term.split(' ')[0]}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium">Early Action</span>
                          </div>
                          <span className="text-sm text-muted-foreground">{deadline.earlyAction}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Clock className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium">Regular Decision</span>
                          </div>
                          <span className="text-sm text-muted-foreground">{deadline.regularDecision}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-success" />
                            <span className="text-sm font-medium">Notification</span>
                          </div>
                          <span className="text-sm text-muted-foreground">{deadline.notification}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="fees" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="card-elegant">
                  <CardHeader>
                    <CardTitle className="text-xl">Undergraduate Costs (Annual)</CardTitle>
                    <CardDescription>2024-2025 Academic Year</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span>Tuition & Fees</span>
                      <span className="font-semibold">{tuitionFees.undergraduate.tuition}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Housing</span>
                      <span className="font-semibold">{tuitionFees.undergraduate.housing}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Meal Plan</span>
                      <span className="font-semibold">{tuitionFees.undergraduate.meals}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Other Fees</span>
                      <span className="font-semibold">{tuitionFees.undergraduate.fees}</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between text-lg font-bold text-primary">
                      <span>Total Cost</span>
                      <span>{tuitionFees.undergraduate.total}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-elegant">
                  <CardHeader>
                    <CardTitle className="text-xl">Graduate Costs (Annual)</CardTitle>
                    <CardDescription>2024-2025 Academic Year</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span>Tuition & Fees</span>
                      <span className="font-semibold">{tuitionFees.graduate.tuition}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Housing</span>
                      <span className="font-semibold">{tuitionFees.graduate.housing}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Meal Plan</span>
                      <span className="font-semibold">{tuitionFees.graduate.meals}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Other Fees</span>
                      <span className="font-semibold">{tuitionFees.graduate.fees}</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between text-lg font-bold text-primary">
                      <span>Total Cost</span>
                      <span>{tuitionFees.graduate.total}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* Scholarships */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-foreground mb-4">Scholarships & Financial Aid</h2>
            <p className="text-xl text-muted-foreground">
              We're committed to making quality education accessible and affordable.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {scholarships.map((scholarship, index) => (
              <Card key={index} className="card-elegant">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{scholarship.name}</CardTitle>
                    <Badge variant="secondary" className="bg-accent text-accent-foreground">
                      {scholarship.amount}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <CardDescription className="text-sm">
                    <strong>Criteria:</strong> {scholarship.criteria}
                  </CardDescription>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">Renewable:</span>
                    <Badge variant={scholarship.renewable ? "default" : "outline"} className="text-xs">
                      {scholarship.renewable ? "Yes" : "No"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Application Forms */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-foreground mb-4">Application Forms</h2>
            <p className="text-xl text-muted-foreground">
              Download and complete the required forms for your application.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="card-elegant text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Undergraduate Application</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Complete application form for bachelor's degree programs.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="card-elegant text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Graduate Application</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Application form for master's and doctoral programs.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="card-elegant text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Financial Aid Form</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Apply for scholarships and financial assistance.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="card-elegant hero-gradient">
            <CardContent className="p-12">
              <h2 className="heading-md text-white mb-6">
                Ready to Apply to Apex College?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Take the first step towards your future. Start your application today or 
                get in touch with our admissions team for personalized guidance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                  Start Application
                </Button>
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

export default Admissions;