
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, Server, Code, Terminal, Settings } from "lucide-react"; // Removed Docker import

interface SkillCardProps {
  title: string;
  description: string;
  icon: 'database' | 'server' | 'code' | 'docker' | 'terminal' | 'settings';
  delay?: number;
}

const SkillCard = ({ title, description, icon, delay = 0 }: SkillCardProps) => {
  const iconMap = {
    database: <Database className="w-10 h-10 text-primary" />,
    server: <Server className="w-10 h-10 text-primary" />,
    code: <Code className="w-10 h-10 text-primary" />,
    docker: <Terminal className="w-10 h-10 text-primary" />, // Replaced Docker with Terminal for now
    terminal: <Terminal className="w-10 h-10 text-primary" />,
    settings: <Settings className="w-10 h-10 text-primary" />
  };

  return (
    <div className={`animate-fade-in opacity-0`} style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}>
      <Card className="h-full border-muted hover:border-primary transition-all duration-300 hover:shadow-md">
        <CardHeader className="flex flex-row items-center gap-4 pb-2">
          {iconMap[icon]}
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-muted-foreground text-sm">{description}</CardDescription>
        </CardContent>
      </Card>
    </div>
  );
};

export default SkillCard;
