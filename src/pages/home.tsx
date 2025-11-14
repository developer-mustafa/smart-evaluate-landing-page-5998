import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  TrendingUp,
  BarChart3,
  Trophy,
  FileText,
  Target,
  BookOpen,
  MessageCircle,
  Clock,
  PenTool,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  Star,
  Zap,
  UserCheck,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Smart Evaluator" className="h-10 w-10" />
            <div>
              <h1 className="text-xl font-bold text-foreground">Smart Evaluator</h1>
              <p className="text-xs text-muted-foreground">Collaborate to Elevate</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#problem" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Problem
            </a>
            <a href="#solution" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Solution
            </a>
            <a href="#features" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Features
            </a>
            <a href="#benefits" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Benefits
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              How It Works
            </a>
            <a href="#developer" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              About
            </a>
          </div>
          <Button asChild className="rounded-full px-6">
            <a href="https://evaluate-app11-mustafasir.netlify.app" target="_blank" rel="noopener noreferrer">
              Get Started
            </a>
          </Button>
        </div>
      </nav>

      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: "url('/hero-image.png')" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Star className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Revolutionary Learning Platform</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
              Smart <span className="text-primary">Evaluator</span>
            </h1>
            
            <p className="text-3xl md:text-4xl font-semibold text-primary">
              Collaborate to Elevate
            </p>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Revolutionary group-based learning model that transforms passive students into active collaborators
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button asChild size="lg" className="rounded-full px-8 text-lg h-14 min-w-[200px]">
                <a href="https://evaluate-app11-mustafasir.netlify.app" target="_blank" rel="noopener noreferrer">
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-8 text-lg h-14 min-w-[200px]">
                <a href="https://evaluate-app11-mustafasir.netlify.app" target="_blank" rel="noopener noreferrer">
                  View Demo
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="problem" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              The Problem with Traditional Learning
            </h2>
            <p className="text-xl text-muted-foreground">
              Current educational systems face significant challenges that hinder student success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: UserCheck,
                title: "Isolated Learning",
                description: "Students learn alone without peer collaboration",
                color: "text-red-500",
              },
              {
                icon: TrendingUp,
                title: "Weak Student Neglect",
                description: "Struggling students fall behind without support",
                color: "text-orange-500",
              },
              {
                icon: Zap,
                title: "No Group Motivation",
                description: "Lack of competitive spirit and peer inspiration",
                color: "text-amber-500",
              },
              {
                icon: Clock,
                title: "Slow Teacher Monitoring",
                description: "Manual tracking is time-consuming and inefficient",
                color: "text-yellow-500",
              },
              {
                icon: BookOpen,
                title: "Passive Learning",
                description: "Students only listen and write, no active engagement",
                color: "text-lime-500",
              },
            ].map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow border-2">
                  <CardContent className="p-6 space-y-4">
                    <div className={`w-12 h-12 rounded-full bg-muted flex items-center justify-center ${problem.color}`}>
                      <problem.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{problem.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="solution" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              The Smart Evaluator <span className="text-primary">Solution</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Transform your classroom with our innovative group-based learning model
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card className="border-2 border-primary/20 bg-primary/5">
                <CardContent className="p-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <Users className="w-8 h-8 text-primary" />
                    <h3 className="text-2xl font-bold text-foreground">Group-Based Learning</h3>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Students work in teams of 4-6 members, fostering collaboration and peer support. Each team member has a specific role, ensuring active participation and accountability.
                  </p>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Target, title: "Team Leader", desc: "Guides the team" },
                  { icon: PenTool, title: "Report Writer", desc: "Documents work" },
                  { icon: Clock, title: "Time Keeper", desc: "Manages schedule" },
                  { icon: Lightbulb, title: "Resource Maker", desc: "Creates materials" },
                ].map((role, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="h-full hover:border-primary transition-colors">
                      <CardContent className="p-4 space-y-2 text-center">
                        <role.icon className="w-6 h-6 text-primary mx-auto" />
                        <h4 className="font-bold text-sm text-foreground">{role.title}</h4>
                        <p className="text-xs text-muted-foreground">{role.desc}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <img
                src="/team-roles.png"
                alt="Team collaboration"
                className="rounded-2xl shadow-2xl border-4 border-border w-full"
              />
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-primary">4-6</div>
                  <div className="text-sm text-muted-foreground">Students per Team</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Active Engagement</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-primary">Real-time</div>
                  <div className="text-sm text-muted-foreground">Feedback</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Powerful Features
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need for effective collaborative learning
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Users,
                title: "Collaborative Learning",
                description: "Teams of 4-6 students with clearly defined roles working together towards common goals",
              },
              {
                icon: Zap,
                title: "Real-Time Evaluation",
                description: "Instant feedback on performance helps students understand their progress immediately",
              },
              {
                icon: TrendingUp,
                title: "Progress Tracking",
                description: "Monitor every student's growth with detailed analytics and performance metrics",
              },
              {
                icon: Trophy,
                title: "Competitive Teams",
                description: "Healthy competition between teams motivates students to achieve excellence",
              },
              {
                icon: FileText,
                title: "Automated Reports",
                description: "Data-driven insights and automated report generation save teachers valuable time",
              },
              {
                icon: MessageCircle,
                title: "Soft Skills Development",
                description: "Build essential skills like leadership, communication, and teamwork through collaboration",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-xl hover:border-primary transition-all duration-300 group">
                  <CardContent className="p-6 space-y-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="benefits" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Benefits for Everyone
            </h2>
            <p className="text-xl text-muted-foreground">
              Transforming education for both students and teachers
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h3 className="text-3xl font-bold text-foreground">For Students</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      "Team-based collaborative learning",
                      "Defined roles and responsibilities",
                      "Peer support for weak students",
                      "Instant performance feedback",
                      "Soft skills development",
                      "Competitive motivation",
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                        <p className="text-foreground font-medium">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-2 border-secondary/30 bg-gradient-to-br from-secondary/5 to-transparent">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-secondary-foreground" />
                    </div>
                    <h3 className="text-3xl font-bold text-foreground">For Teachers</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      "Easy progress monitoring",
                      "Automated report cards",
                      "Real-time data and charts",
                      "Student ranking insights",
                      "Time-saving assessment",
                      "Data-driven teaching decisions",
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                        <p className="text-foreground font-medium">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-12 max-w-4xl mx-auto"
          >
            <img
              src="/dashboard.png"
              alt="Teacher monitoring dashboard"
              className="rounded-2xl shadow-2xl border-4 border-border w-full"
            />
          </motion.div>
        </div>
      </section>

      <section id="how-it-works" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Simple steps to transform your classroom
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                step: "01",
                title: "Form Teams",
                description: "Create collaborative teams of 4-6 students based on diverse skill levels",
                icon: Users,
              },
              {
                step: "02",
                title: "Assign Roles",
                description: "Give each team member a specific role: Team Leader, Report Writer, Time Keeper, or Resource Maker",
                icon: Target,
              },
              {
                step: "03",
                title: "Collaborate on Tasks",
                description: "Students work together on assignments, supporting each other and learning from peers",
                icon: MessageCircle,
              },
              {
                step: "04",
                title: "Submit Work",
                description: "Teams submit their completed work through the platform for evaluation",
                icon: FileText,
              },
              {
                step: "05",
                title: "Receive Feedback",
                description: "Get instant feedback, rankings, and performance insights to track progress",
                icon: Zap,
              },
              {
                step: "06",
                title: "Track Progress",
                description: "Monitor growth over time and continuously improve together as a team",
                icon: TrendingUp,
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-2xl font-bold text-primary-foreground">
                          {step.step}
                        </div>
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <step.icon className="w-6 h-6 text-primary" />
                          <h3 className="text-2xl font-bold text-foreground">{step.title}</h3>
                        </div>
                        <p className="text-lg text-muted-foreground leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-12 max-w-4xl mx-auto"
          >
            <img
              src="/teacher-monitoring.png"
              alt="Teacher monitoring interface"
              className="rounded-2xl shadow-2xl border-4 border-border w-full"
            />
          </motion.div>
        </div>
      </section>

      <section id="developer" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About the Developer
            </h2>
            <p className="text-xl text-muted-foreground">
              Meet the mind behind Smart Evaluator
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Card className="border-2 border-primary/20">
              <CardContent className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <img
                    src="/developer-photo.png"
                    alt="Mustafa Rahman"
                    className="w-48 h-48 rounded-full object-cover border-4 border-primary shadow-xl"
                  />
                  <div className="flex-1 space-y-4 text-center md:text-left">
                    <h3 className="text-3xl font-bold text-foreground">Mustafa Rahman</h3>
                    <div className="space-y-2">
                      <p className="text-xl text-primary font-semibold">Software Engineer</p>
                      <p className="text-lg text-muted-foreground">Istanbul, Turkey (Remote)</p>
                      <p className="text-lg text-muted-foreground">ICT Lecturer at MMMC/MIFM</p>
                    </div>
                    <p className="text-lg text-foreground leading-relaxed">
                      Passionate about transforming education through technology. With experience as both a software engineer and educator, I understand the challenges in modern classrooms and build solutions that make a real difference.
                    </p>
                    <div className="pt-4">
                      <Button asChild size="lg" className="rounded-full px-8">
                        <a href="https://evaluate-app11-mustafasir.netlify.app" target="_blank" rel="noopener noreferrer">
                          View Live Platform <ArrowRight className="ml-2 w-5 h-5" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Join the Revolution</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold text-foreground">
              Transform Your Classroom <span className="text-primary">Today</span>
            </h2>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Join educators and students who are already experiencing the power of collaborative learning
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button asChild size="lg" className="rounded-full px-10 text-lg h-16 min-w-[220px] shadow-lg hover:shadow-xl transition-all">
                <a href="https://evaluate-app11-mustafasir.netlify.app" target="_blank" rel="noopener noreferrer">
                  Get Started Now <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-10 text-lg h-16 min-w-[220px] border-2">
                <a href="mailto:mustafa@smartevaluator.com">
                  Contact Us
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto">
              <div className="space-y-2">
                <div className="text-5xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Active Students</div>
              </div>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Teachers Using</div>
              </div>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-primary">95%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-secondary text-secondary-foreground py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img src="/logo.png" alt="Smart Evaluator" className="h-10 w-10" />
                <div>
                  <h3 className="font-bold text-lg">Smart Evaluator</h3>
                  <p className="text-sm opacity-80">Collaborate to Elevate</p>
                </div>
              </div>
              <p className="text-sm opacity-80">
                Revolutionary group-based learning platform transforming education worldwide.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="opacity-80 hover:opacity-100 transition-opacity">Features</a></li>
                <li><a href="#benefits" className="opacity-80 hover:opacity-100 transition-opacity">Benefits</a></li>
                <li><a href="#how-it-works" className="opacity-80 hover:opacity-100 transition-opacity">How It Works</a></li>
                <li><a href="https://evaluate-app11-mustafasir.netlify.app" target="_blank" rel="noopener noreferrer" className="opacity-80 hover:opacity-100 transition-opacity">Get Started</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#developer" className="opacity-80 hover:opacity-100 transition-opacity">About</a></li>
                <li><a href="mailto:mustafa@smartevaluator.com" className="opacity-80 hover:opacity-100 transition-opacity">Contact</a></li>
                <li><a href="/privacy" className="opacity-80 hover:opacity-100 transition-opacity">Privacy Policy</a></li>
                <li><a href="/terms" className="opacity-80 hover:opacity-100 transition-opacity">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>Istanbul, Turkey</li>
                <li>mustafa@smartevaluator.com</li>
                <li>ICT Lecturer at MMMC/MIFM</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/20 pt-8 text-center text-sm opacity-80">
            <p>© {new Date().getFullYear()} Smart Evaluator. All rights reserved. Built with ❤️ by Mustafa Rahman</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
