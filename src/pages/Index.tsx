
import { useEffect } from 'react';
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Terminal from "@/components/Terminal";
import SkillBar from "@/components/SkillBar";
import SkillCard from "@/components/SkillCard";
import ProjectCard from "@/components/ProjectCard";
import TimelineItem from "@/components/TimelineItem";
import ContactForm from "@/components/ContactForm";
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';

const Index = () => {
  // Terminal commands to simulate Java code
  const commands = [
    "import org.springframework.boot.SpringApplication;",
    "import org.springframework.boot.autoconfigure.SpringBootApplication;",
    "",
    "@SpringBootApplication",
    "public class PortfolioApplication {",
    "    public static void main(String[] args) {",
    "        // Inicializando aplicação de portfólio",
    "        SpringApplication.run(PortfolioApplication.class, args);",
    "        System.out.println(\"Portfólio Backend inicializado com sucesso!\");",
    "    }",
    "}"
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    document.title = "Portfolio Backend Developer";
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="pt-24 md:pt-32 pb-16 md:pb-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col-reverse md:flex-row items-center">
            <div className="md:w-1/2 mt-8 md:mt-0 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                Desenvolvedor <span className="text-primary">Backend</span> Java
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Arquitetando soluções robustas e escaláveis com Java, Spring e tecnologias modernas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button onClick={() => scrollToSection('projects')} size="lg" className="w-full sm:w-auto">
                  Ver Projetos
                </Button>
                <Button onClick={() => scrollToSection('contact')} variant="outline" size="lg" className="w-full sm:w-auto">
                  Entrar em Contato
                </Button>
              </div>
              <div className="mt-8 flex gap-6 justify-center md:justify-start">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:example@email.com" className="text-muted-foreground hover:text-primary transition-colors">
                  <Mail size={24} />
                </a>
              </div>
            </div>
            <div className="md:w-1/2">
              <Terminal commands={commands} />
            </div>
          </div>
          <div className="flex justify-center mt-16">
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full animate-bounce" 
              onClick={() => scrollToSection('skills')}
            >
              <ArrowDown className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
      
      {/* Skills Section */}
      <section id="skills" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Habilidades Técnicas</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Domino as tecnologias necessárias para construir aplicações backend robustas e escaláveis.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <SkillCard 
              title="Java Development" 
              icon="code"
              description="Desenvolvimento avançado com Java 8+ utilizando streams, lambda e recursos modernos da linguagem."
              delay={100}
            />
            <SkillCard 
              title="Spring Framework" 
              icon="server"
              description="Spring Boot, Spring MVC, Spring Data e Spring Security para arquiteturas robustas."
              delay={200}
            />
            <SkillCard 
              title="Bancos de Dados" 
              icon="database"
              description="PostgreSQL, MySQL, MongoDB e Redis, com otimizações de consultas e modelagem."
              delay={300}
            />
            <SkillCard 
              title="Containerização" 
              icon="docker"
              description="Docker, Docker Compose e Kubernetes para ambientes de desenvolvimento e produção."
              delay={400}
            />
            <SkillCard 
              title="DevOps" 
              icon="terminal"
              description="CI/CD com Jenkins, GitHub Actions, e infraestrutura como código usando Terraform."
              delay={500}
            />
            <SkillCard 
              title="Arquitetura" 
              icon="settings"
              description="Microsserviços, Event-Driven, DDD e implementações de Clean Architecture."
              delay={600}
            />
          </div>
          
          <div className="mt-20">
            <h3 className="text-2xl font-bold mb-6 text-center">Proficiência</h3>
            <div className="max-w-3xl mx-auto">
              <SkillBar name="Java" percentage={95} color="#3592C4" delay={200} />
              <SkillBar name="Spring Framework" percentage={90} color="#6DB33F" delay={400} />
              <SkillBar name="API RESTful" percentage={92} color="#FF5733" delay={600} />
              <SkillBar name="SQL/NoSQL" percentage={85} color="#336791" delay={800} />
              <SkillBar name="Kafka" percentage={80} color="#231F20" delay={1000} />
              <SkillBar name="Docker" percentage={88} color="#2496ED" delay={1200} />
              <SkillBar name="Testes" percentage={82} color="#ff4785" delay={1400} />
              <SkillBar name="Git/CI-CD" percentage={85} color="#F05032" delay={1600} />
            </div>
          </div>
        </div>
      </section>
      
      {/* Projects Section */}
      <section id="projects" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Projetos</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Alguns dos meus projetos mais recentes, demonstrando minha experiência técnica e capacidade de resolver problemas.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              title="Microservices E-commerce"
              description="Arquitetura de microsserviços para uma plataforma de e-commerce usando Spring Cloud."
              technologies={["Java", "Spring Boot", "Spring Cloud", "Kafka", "Docker"]}
              image="https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=500"
              githubLink="https://github.com"
              delay={100}
            />
            <ProjectCard
              title="API de Pagamentos"
              description="Sistema de processamento de pagamentos com integração a gateways e implementação de retry patterns."
              technologies={["Java", "Spring Boot", "PostgreSQL", "RabbitMQ", "JUnit"]}
              image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500"
              githubLink="https://github.com"
              liveLink="https://api-demo.com"
              delay={300}
            />
            <ProjectCard
              title="Sistema de Autenticação"
              description="Solução de autenticação e autorização com OAuth2, JWT e multi-tenant."
              technologies={["Java 17", "Spring Security", "Keycloak", "Redis", "Docker"]}
              image="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500"
              githubLink="https://github.com"
              delay={500}
            />
          </div>
        </div>
      </section>
      
      {/* Experience Section */}
      <section id="experience" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Experiência Profissional</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Minha trajetória profissional como desenvolvedor backend.
            </p>
          </div>
          
          <div className="mt-12">
            <TimelineItem
              title="Tech Lead Backend"
              company="Empresa de Tecnologia"
              period="2021 - Presente"
              description="Liderança técnica em equipe de desenvolvimento backend, implementando arquiteturas de microsserviços."
              technologies={["Java", "Spring Boot", "Kafka", "Docker", "Kubernetes"]}
              achievements={[
                "Redução de 40% no tempo de resposta das APIs",
                "Implementação de arquitetura baseada em eventos",
                "Migração para infraestrutura cloud-native",
                "Mentoria de desenvolvedores júnior"
              ]}
              delay={100}
            />
            
            <TimelineItem
              title="Desenvolvedor Java Sênior"
              company="Fintech"
              period="2018 - 2021"
              description="Desenvolvimento de sistemas financeiros com foco em segurança e escalabilidade."
              technologies={["Java", "Spring", "PostgreSQL", "Docker", "AWS"]}
              achievements={[
                "Desenvolvimento de gateway de pagamentos processando 10k+ transações/min",
                "Implementação de sistema anti-fraude baseado em ML",
                "Otimização de consultas SQL reduzindo 60% do tempo de processamento",
                "Implementação de CI/CD com Jenkins"
              ]}
              isLeft={true}
              delay={300}
            />
            
            <TimelineItem
              title="Desenvolvedor Backend"
              company="Consultoria de Software"
              period="2016 - 2018"
              description="Desenvolvimento de soluções personalizadas para clientes em diversos setores."
              technologies={["Java", "Spring", "Hibernate", "MySQL", "Git"]}
              achievements={[
                "Desenvolvimento completo de APIs RESTful para 5+ projetos",
                "Implementação de testes automatizados aumentando cobertura para 85%",
                "Integração com múltiplos sistemas de terceiros"
              ]}
              delay={500}
            />
          </div>
        </div>
      </section>
      
      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Vamos Trabalhar Juntos</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Estou disponível para discussões sobre novos projetos, oportunidades ou para compartilhar conhecimentos.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">Entre em Contato</h3>
              <p className="text-muted-foreground mb-6">
                Preencha o formulário ou entre em contato através dos seguintes canais:
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-primary" />
                  <a href="mailto:example@email.com" className="text-muted-foreground hover:text-primary transition-colors">
                    example@email.com
                  </a>
                </div>
                <div className="flex items-center">
                  <Linkedin className="w-5 h-5 mr-3 text-primary" />
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    linkedin.com/in/seu-perfil
                  </a>
                </div>
                <div className="flex items-center">
                  <Github className="w-5 h-5 mr-3 text-primary" />
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    github.com/seu-usuario
                  </a>
                </div>
              </div>
            </div>
            
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-8 bg-card border-t border-muted">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-xl font-bold text-primary font-jetbrains mb-4 md:mb-0">DEV<span className="text-accent">&lt;BackEnd&gt;</span></div>
            <div className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} - Desenvolvido com React e Tailwind CSS
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
