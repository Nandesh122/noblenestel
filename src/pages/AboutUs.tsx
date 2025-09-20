import React from 'react';
import { Heart, Star, Users, Award, Palette, Download } from 'lucide-react';

const AboutUs: React.FC = () => {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & Creative Director",
      bio: "Sarah started Creative Journals with a passion for handmade art and digital creativity. With over 8 years in graphic design, she brings artistic vision to every journal page.",
      image: ""
    },
    {
      name: "Emma Wilson",
      role: "Lead Designer",
      bio: "Emma specializes in vintage and botanical designs. Her attention to detail and love for nature-inspired themes make her journals truly special.",
      image: ""
    },
    {
      name: "Maria Rodriguez",
      role: "Customer Success Manager",
      bio: "Maria ensures every customer has an amazing experience. She's passionate about helping crafters find the perfect journals for their creative projects.",
      image: ""
    }
  ];

  const stats = [
    { number: "10,000+", label: "Happy Customers", icon: Users },
    { number: "150+", label: "Journal Designs", icon: Palette },
    { number: "50,000+", label: "Downloads", icon: Download },
    { number: "4.9/5", label: "Customer Rating", icon: Star }
  ];

  return (
    <div className="min-h-screen bg-boho-bg">
      {/* Hero Section */}
      <section className="bg-stone-100 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center border border-boho-accent rounded-full px-4 py-2 text-sm text-boho-accent">
                <span className="mr-2">💫</span>
                Our Story
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight font-serif">
                <span className="text-boho-primary">Crafting</span>
                <br />
                <span className="text-boho-text">Beautiful Stories</span>
              </h1>
              
              <div className="flex items-center space-x-2 text-lg">
                <span className="text-boho-text">Made with</span>
                <Heart className="w-5 h-5 text-red-500 fill-current" />
                <span className="text-boho-text">since 2020</span>
              </div>
              
              <p className="text-boho-text/90 text-lg leading-relaxed">
                We believe everyone has a story to tell and creativity to express. Our mission is to provide beautiful, 
                high-quality printable journals that inspire crafters, artists, and storytellers around the world.
              </p>
            </div>
            
            <div className="relative">
              <div className="border-2 border-dashed border-boho-accent/50 rounded-3xl p-8">
                <div className="bg-white rounded-2xl p-6 shadow-xl">
                  <div className="space-y-4">
                    <div className="h-32 bg-stone-200 rounded-lg flex items-center justify-center">
                      <Award className="w-12 h-12 text-boho-secondary" />
                    </div>
                    <div className="text-center">
                      <h3 className="font-bold text-boho-text mb-2 font-serif">Award Winning Designs</h3>
                      <p className="text-boho-text/90 text-sm">Recognized for excellence in digital craft design</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-boho-bg">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-white rounded-xl p-6 shadow-lg">
                <div className="w-16 h-16 bg-boho-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-boho-secondary" />
                </div>
                <div className="text-3xl font-bold text-boho-text mb-2">{stat.number}</div>
                <div className="text-boho-text/90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-serif">
              Our <span className="text-boho-primary">Journey</span>
            </h2>
            <p className="text-boho-text text-lg">
              From a small craft room to a global creative community
            </p>
          </div>
          
          <div className="space-y-12">
            <div className="bg-stone-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-boho-text mb-4 font-serif">The Beginning (2020)</h3>
              <p className="text-boho-text/90 leading-relaxed">
                It all started in Sarah's craft room during the pandemic. Frustrated by the lack of beautiful, 
                affordable printable journals, she decided to create her own. What began as a personal project 
                quickly became a passion when friends and family fell in love with her designs.
              </p>
            </div>
            
            <div className="bg-amber-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-boho-text mb-4 font-serif">Growing Community (2021-2022)</h3>
              <p className="text-boho-text/90 leading-relaxed">
                Word spread through social media and craft communities. We expanded our team, added Emma and Maria, 
                and launched our first collection of 50 unique journal designs. Our Etsy shop reached 1,000 sales 
                in just six months!
              </p>
            </div>
            
            <div className="bg-green-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-boho-text mb-4 font-serif">Innovation & Excellence (2023-2025)</h3>
              <p className="text-boho-text/90 leading-relaxed">
                Today, we've helped over 10,000 crafters create beautiful journals. We continue to innovate with 
                new designs, seasonal collections, and interactive digital elements. Our commitment to quality and 
                customer satisfaction remains at the heart of everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-boho-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-serif">
              Meet Our <span className="text-boho-primary">Team</span>
            </h2>
            <p className="text-boho-text text-lg">
              The creative minds behind your favorite journal designs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 text-center">
                <div className="w-24 h-24 bg-stone-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl font-bold text-boho-secondary">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-boho-text mb-2 font-serif">{member.name}</h3>
                <p className="text-boho-secondary font-semibold mb-4">{member.role}</p>
                <p className="text-boho-text/90 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-serif">
              Our <span className="text-boho-primary">Values</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-boho-text mb-2">Passion</h3>
              <p className="text-boho-text/90">Everything we create comes from a genuine love for art and creativity.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-boho-text mb-2">Quality</h3>
              <p className="text-boho-text/90">We never compromise on quality, ensuring every design meets our high standards.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-boho-text mb-2">Community</h3>
              <p className="text-boho-text/90">We're building a supportive community of creators who inspire each other.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
