
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/90 backdrop-blur-md shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold text-primary font-jetbrains">DEV<span className="text-accent">&lt;BackEnd&gt;</span></div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-foreground hover:text-primary transition-colors">Home</button>
            <button onClick={() => scrollToSection('skills')} className="text-foreground hover:text-primary transition-colors">Habilidades</button>
            <button onClick={() => scrollToSection('projects')} className="text-foreground hover:text-primary transition-colors">Projetos</button>
            <button onClick={() => scrollToSection('experience')} className="text-foreground hover:text-primary transition-colors">Experiência</button>
            <button onClick={() => scrollToSection('contact')} className="text-foreground hover:text-primary transition-colors">Contato</button>
          </div>
          
          <Button onClick={() => scrollToSection('contact')} className="hidden md:block bg-primary text-white hover:bg-primary/80">
            Vamos Conversar
          </Button>
          
          {/* Mobile Menu Button */}
          <button onClick={toggleMenu} className="md:hidden text-foreground">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 bg-card rounded-lg shadow-lg">
            <div className="flex flex-col space-y-4 px-4">
              <button onClick={() => scrollToSection('home')} className="text-foreground hover:text-primary transition-colors py-2">Home</button>
              <button onClick={() => scrollToSection('skills')} className="text-foreground hover:text-primary transition-colors py-2">Habilidades</button>
              <button onClick={() => scrollToSection('projects')} className="text-foreground hover:text-primary transition-colors py-2">Projetos</button>
              <button onClick={() => scrollToSection('experience')} className="text-foreground hover:text-primary transition-colors py-2">Experiência</button>
              <button onClick={() => scrollToSection('contact')} className="text-foreground hover:text-primary transition-colors py-2">Contato</button>
              <Button onClick={() => scrollToSection('contact')} className="bg-primary text-white hover:bg-primary/80 w-full">
                Vamos Conversar
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
