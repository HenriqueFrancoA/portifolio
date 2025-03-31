
import { useState, useEffect } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

interface TerminalProps {
  commands: string[];
  typingSpeed?: number;
  startDelay?: number;
}

const Terminal = ({ commands, typingSpeed = 50, startDelay = 500 }: TerminalProps) => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState('');
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isTyping) return;
    
    const timer = setTimeout(() => {
      setIsTyping(true);
      typeText();
    }, startDelay);
    
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const typeText = () => {
    if (lineIndex >= commands.length) return;
    
    const line = commands[lineIndex];
    
    if (charIndex < line.length) {
      setCurrentLine(prev => prev + line[charIndex]);
      setCharIndex(charIndex + 1);
      setTimeout(typeText, typingSpeed + Math.random() * 20);
    } else {
      setDisplayedLines([...displayedLines, currentLine]);
      setCurrentLine('');
      setCharIndex(0);
      setLineIndex(lineIndex + 1);
      
      setTimeout(typeText, typingSpeed * 5);
    }
  };

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <div className="ide-window w-full md:w-[90%] max-w-3xl mx-auto">
      <div className="ide-header">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="ml-4 text-xs text-gray-400">terminal@dev-java</div>
      </div>
      <div className="p-4 bg-idea-dark overflow-hidden terminal-output">
        <div className="text-green-500">$ ./start-portfolio.sh</div>
        {displayedLines.map((line, index) => (
          <div key={index} className={`${line.includes('class') || line.includes('@') ? 'text-idea-orange' : line.includes('String') || line.includes('import') ? 'text-idea-blue' : line.includes('//') ? 'text-idea-green' : 'text-white'}`}>
            {line}
          </div>
        ))}
        <div className="flex">
          <span className={`${currentLine.includes('class') || currentLine.includes('@') ? 'text-idea-orange' : currentLine.includes('String') || currentLine.includes('import') ? 'text-idea-blue' : currentLine.includes('//') ? 'text-idea-green' : 'text-white'}`}>
            {currentLine}
          </span>
          <span className={`w-2 h-5 bg-white inline-block ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'} animate-terminal-cursor`}></span>
        </div>
      </div>
    </div>
  );
};

export default Terminal;
