import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin, Instagram, MessageCircle, Zap, Lightbulb, Palette, Truck } from "lucide-react";

/**
 * Magic Design - Bold Modern Red & Black Theme
 * Design Philosophy: Brutalist Modern with Bold Red Energy
 * - Bold red (#E63946) as primary accent
 * - Strong contrast between black, white, and red
 * - Asymmetric layout with dynamic elements
 * - Animations reflecting speed and production power
 */

export default function Home() {
  const services = [
    {
      icon: Zap,
      title: "إعلانات ضوئية LED",
      description: "تصاميم إعلانية ضوئية عالية الجودة بتقنيات LED حديثة تجذب الانتباه وتضمن الرؤية الليلية المثالية",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663539430616/EFRUvsJ3EPPEE4rxJtpawK/services-showcase-Y4gowBLfYC6wJvCHeSCtEc.webp"
    },
    {
      icon: Palette,
      title: "طباعة عالية الجودة",
      description: "خدمات طباعة احترافية للإعلانات والمنتجات بأعلى معايير الجودة والدقة والألوان الحية",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663539430616/EFRUvsJ3EPPEE4rxJtpawK/production-process-2DRJDoKmND4YUwoSC4SiAP.webp"
    },
    {
      icon: Lightbulb,
      title: "تصميم إبداعي",
      description: "فريق تصميم متخصص يحول أفكارك إلى واقع بصري مذهل يعكس هوية علامتك التجارية",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663539430616/EFRUvsJ3EPPEE4rxJtpawK/quality-materials-8ExFhwfXw2KSXimeAwCZLE.webp"
    },
    {
      icon: Truck,
      title: "توصيل لجميع المحافظات",
      description: "خدمة توصيل سريعة وآمنة لجميع أنحاء العراق مع ضمان وصول منتجاتك في أفضل حالة",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663539430616/EFRUvsJ3EPPEE4rxJtpawK/hero-banner-kLfiueXr3SoxrkneT8o7Gt.webp"
    }
  ];

  const contactMethods = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+9647712517672",
      link: "https://wa.me/9647712517672",
      color: "text-green-600"
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@o8b0",
      link: "https://instagram.com/o8b0",
      color: "text-pink-600"
    },
    {
      icon: MapPin,
      label: "الموقع",
      value: "اضغط للخريطة",
      link: "https://maps.app.goo.gl/k6Rh2Pd8RKNZMAmp9",
      color: "text-red-600"
    }
  ];

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-border z-50 shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <span className="text-white font-bold text-lg" style={{fontFamily: "'Poppins', sans-serif"}}>M</span>
            </div>
            <span className="font-bold text-lg text-foreground" style={{fontFamily: "'Poppins', sans-serif"}}>Magic Design</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">الخدمات</a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">التواصل</a>
            <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={scrollToContact}>اطلب الآن</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6" style={{fontFamily: "'Poppins', sans-serif"}}>
              نصنع <span className="text-primary">إعلانك</span> بأعلى جودة
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              مصنع الإعلان الضوئي Magic Design متخصصون في تصميم وإنتاج إعلانات ضوئية احترافية وطباعة عالية الجودة لضمان نجاح علامتك التجارية
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90" onClick={scrollToContact}>
                ابدأ الآن
              </Button>
              <Button size="lg" variant="outline" onClick={scrollToServices}>
                تعرف أكثر
              </Button>
            </div>
          </div>
          <div className="relative animate-slide-in-right">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663539430616/EFRUvsJ3EPPEE4rxJtpawK/hero-banner-kLfiueXr3SoxrkneT8o7Gt.webp" 
              alt="Magic Design Production" 
              className="rounded-lg shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50 relative">
        <div className="container">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-border"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-center" style={{fontFamily: "'Poppins', sans-serif"}}>
              خدماتنا المميزة
            </h2>
            <div className="h-px flex-1 bg-border"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="p-6 border-none shadow-lg hover:shadow-2xl transition-all duration-300 group overflow-hidden">
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                      <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold mb-3" style={{fontFamily: "'Poppins', sans-serif"}}>{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-32 object-cover rounded-md opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute bottom-10 left-10 w-60 h-60 bg-white rounded-full"></div>
        </div>
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{fontFamily: "'Poppins', sans-serif"}}>
              تواصل معنا الآن
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              نحن هنا لمساعدتك في تحقيق أحلامك الإعلانية
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <a
                  key={index}
                  href={method.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-lg p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
                >
                  <div className="flex justify-center mb-4">
                    <Icon className={`w-12 h-12 ${method.color} group-hover:scale-110 transition-transform`} />
                  </div>
                  <h3 className="font-bold text-lg mb-2" style={{fontFamily: "'Poppins', sans-serif"}}>{method.label}</h3>
                  <p className="text-muted-foreground font-medium">{method.value}</p>
                </a>
              );
            })}
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-8 text-white text-center">
            <p className="text-lg mb-4">
              📦 <strong>توفر توصيل لكافة المحافظات</strong>
            </p>
            <p className="text-white/90">
              نضمن وصول منتجاتك بأفضل حالة وفي الوقت المحدد
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                  <span className="text-white font-bold" style={{fontFamily: "'Poppins', sans-serif"}}>M</span>
                </div>
                <span className="font-bold" style={{fontFamily: "'Poppins', sans-serif"}}>Magic Design</span>
              </div>
              <p className="text-white/70 text-sm">
                مصنع الإعلان الضوئي والطباعة الاحترافية
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{fontFamily: "'Poppins', sans-serif"}}>الخدمات</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#services" className="hover:text-primary transition-colors">إعلانات ضوئية</a></li>
                <li><a href="#services" className="hover:text-primary transition-colors">طباعة عالية الجودة</a></li>
                <li><a href="#services" className="hover:text-primary transition-colors">التصميم الإبداعي</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{fontFamily: "'Poppins', sans-serif"}}>التواصل</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+9647712517672</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>info@magicdesign.iq</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{fontFamily: "'Poppins', sans-serif"}}>تابعنا</h4>
              <div className="flex gap-4">
                <a href="https://instagram.com/o8b0" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center hover:bg-primary/80 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://wa.me/9647712517672" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center hover:bg-green-700 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-sm text-white/70">
            <p>&copy; 2026 Magic Design. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
