
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from 'lucide-react';

interface TimelineItemProps {
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  achievements: string[];
  isLeft?: boolean;
  delay?: number;
}

const TimelineItem = ({
  title,
  company,
  period,
  description,
  technologies,
  achievements,
  isLeft = false,
  delay = 0
}: TimelineItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`relative mb-16 animate-fade-in opacity-0`} style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}>
      {/* Timeline Line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-muted z-0 top-6"></div>
      
      {/* Content */}
      <div className={`flex flex-col md:flex-row ${isLeft ? 'md:flex-row-reverse' : ''} items-center`}>
        {/* Date Marker */}
        <div className="md:w-1/2 flex flex-col items-center mb-4 md:mb-0">
          <div className="bg-primary text-primary-foreground py-1 px-3 rounded-full z-10 text-sm font-medium">
            {period}
          </div>
        </div>
        
        {/* Content Card */}
        <div className="md:w-1/2 z-10">
          <Card className={`w-full md:w-[90%] ${isLeft ? 'md:mr-auto' : 'md:ml-auto'} border-muted hover:border-primary transition-all`}>
            <CardHeader>
              <CardTitle className="text-xl text-primary">{title}</CardTitle>
              <CardDescription className="text-lg font-medium">{company}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {technologies.map((tech, index) => (
                  <Badge key={index} variant="outline" className="bg-muted text-foreground">
                    {tech}
                  </Badge>
                ))}
              </div>
              
              {isExpanded && (
                <div className="mt-4">
                  <h4 className="font-medium mb-2">Principais conquistas:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    {achievements.map((achievement, index) => (
                      <li key={index}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center text-muted-foreground hover:text-foreground"
              >
                {isExpanded ? (
                  <>
                    <ChevronUp size={16} className="mr-1" />
                    Ver menos
                  </>
                ) : (
                  <>
                    <ChevronDown size={16} className="mr-1" />
                    Ver mais
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TimelineItem;
