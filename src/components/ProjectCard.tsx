
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Github, Link } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  githubLink?: string;
  liveLink?: string;
  delay?: number;
}

const ProjectCard = ({
  title,
  description,
  technologies,
  image,
  githubLink,
  liveLink,
  delay = 0
}: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className={`animate-fade-in opacity-0`} style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}>
      <Card 
        className="h-full transition-all duration-300 overflow-hidden border-muted hover:border-primary"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {image && (
          <div className="relative overflow-hidden w-full h-48">
            <img 
              src={image} 
              alt={title} 
              className={`w-full h-full object-cover transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
          </div>
        )}
        <CardHeader>
          <CardTitle className="text-xl text-primary">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            {technologies.map((tech, index) => (
              <Badge key={index} variant="outline" className="bg-muted text-foreground">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          {githubLink && (
            <Button variant="outline" size="sm" asChild>
              <a href={githubLink} target="_blank" rel="noopener noreferrer" className="flex items-center">
                <Github size={16} className="mr-1" />
                Code
              </a>
            </Button>
          )}
          {liveLink && (
            <Button size="sm" asChild>
              <a href={liveLink} target="_blank" rel="noopener noreferrer" className="flex items-center">
                Ver Projeto
                <ArrowRight size={16} className="ml-1" />
              </a>
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
};

export default ProjectCard;
