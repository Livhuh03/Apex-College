import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  Building2,
  Car
} from 'lucide-react';

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    inquiry: '',
    message: ''
  });

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Campus Address',
      details: ['123 Education Lane', 'Academic City, AC 12345', 'United States'],
    },
    {
      icon: Phone,
      title: 'Phone Numbers',
      details: ['Main: (555) 123-4567', 'Admissions: (555) 123-4568', 'Financial Aid: (555) 123-4569'],
    },
    {
      icon: Mail,
      title: 'Email Addresses',
      details: ['info@apexcollege.edu', 'admissions@apexcollege.edu', 'financial@apexcollege.edu'],
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: ['Mon-Fri: 8:00 AM - 6:00 PM', 'Saturday: 9:00 AM - 4:00 PM', 'Sunday: Closed'],
    }
  ];

  const departments = [
    {
      name: 'Admissions Office',
      phone: '(555) 123-4568',
      email: 'admissions@apexcollege.edu',
      location: 'Student Services Building, Room 101',
      hours: 'Mon-Fri: 8:00 AM - 5:00 PM'
    },
    {
      name: 'Financial Aid',
      phone: '(555) 123-4569',
      email: 'financial@apexcollege.edu',
      location: 'Student Services Building, Room 201',
      hours: 'Mon-Fri: 9:00 AM - 4:00 PM'
    },
    {
      name: 'Academic Affairs',
      phone: '(555) 123-4570',
      email: 'academic@apexcollege.edu',
      location: 'Administration Building, Room 305',
      hours: 'Mon-Fri: 8:30 AM - 5:30 PM'
    },
    {
      name: 'Student Services',
      phone: '(555) 123-4571',
      email: 'students@apexcollege.edu',
      location: 'Student Center, Room 150',
      hours: 'Mon-Thu: 8:00 AM - 7:00 PM, Fri: 8:00 AM - 5:00 PM'
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for contacting us. We'll get back to you within 24 hours.",
      });
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        inquiry: '',
        message: ''
      });
      
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="text-center mb-20">
          <h1 className="heading-xl text-foreground mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're here to help! Whether you have questions about admissions, academics, or 
            campus life, our team is ready to assist you.
          </p>
        </section>

        {/* Contact Information Grid */}
        <section className="mb-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <Card key={index} className="card-elegant text-center">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{info.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <div key={idx} className="text-sm text-muted-foreground">
                        {detail}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Main Content */}
        <section className="mb-20">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="card-elegant">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                      <CardDescription>
                        Fill out the form below and we'll get back to you as soon as possible.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="Enter your email"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          placeholder="(555) 123-4567"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="inquiry">Inquiry Type *</Label>
                        <Select value={formData.inquiry} onValueChange={(value) => handleInputChange('inquiry', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select inquiry type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="admissions">Admissions</SelectItem>
                            <SelectItem value="academics">Academic Programs</SelectItem>
                            <SelectItem value="financial">Financial Aid</SelectItem>
                            <SelectItem value="campus">Campus Life</SelectItem>
                            <SelectItem value="visit">Campus Visit</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        placeholder="Brief subject of your inquiry"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        placeholder="Please provide details about your inquiry..."
                        rows={5}
                        required
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full btn-hero" 
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        'Sending...'
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Department Directory */}
            <div className="space-y-6">
              <Card className="card-elegant">
                <CardHeader>
                  <CardTitle className="text-xl">Department Directory</CardTitle>
                  <CardDescription>
                    Contact specific departments directly for specialized assistance.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {departments.map((dept, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-2">
                      <h4 className="font-semibold text-foreground">{dept.name}</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <Phone className="h-3 w-3" />
                          <span>{dept.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail className="h-3 w-3" />
                          <span>{dept.email}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <Building2 className="h-3 w-3 mt-0.5" />
                          <span>{dept.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-3 w-3" />
                          <span>{dept.hours}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Campus Visit */}
              <Card className="card-elegant">
                <CardHeader>
                  <CardTitle className="text-xl">Visit Our Campus</CardTitle>
                  <CardDescription>
                    Experience Apex College firsthand with a personalized campus tour.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-sm text-muted-foreground">
                    <p className="mb-3">
                      Schedule a visit to explore our beautiful campus, meet with faculty, 
                      and get a feel for student life at Apex College.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>Tours available Mon-Fri at 10 AM and 2 PM</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Car className="h-4 w-4 text-primary" />
                        <span>Visitor parking available at Main Gate</span>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full" variant="outline">
                    Schedule Campus Visit
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section>
          <Card className="card-elegant overflow-hidden">
            <CardHeader>
              <CardTitle className="text-2xl">Campus Location</CardTitle>
              <CardDescription>
                Find us at the heart of Academic City, easily accessible by car or public transportation.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="w-full h-96 bg-muted flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Interactive Campus Map</h3>
                  <p className="text-muted-foreground max-w-sm">
                    123 Education Lane, Academic City, AC 12345
                  </p>
                  <Button className="mt-4" variant="outline">
                    Get Directions
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Contact;