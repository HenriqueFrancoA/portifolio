import { useState, useEffect } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

interface TerminalProps {
  commands: string[];
  typingSpeed?: number;
  startDelay?: number;
}

const Terminal = ({ commands, typingSpeed = 1, startDelay = 50 }: TerminalProps) => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState('');
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  const isMobile = useIsMobile();

  // Função para digitar o texto
  const typeText = () => {
    if (lineIndex >= commands.length) {
      return; // Para quando todas as linhas forem exibidas
    }

    const line = commands[lineIndex];

    if (charIndex < line.length) {
      // Adiciona o próximo caractere à linha atual
      setCurrentLine(line.substring(0, charIndex + 1));
      setCharIndex(prev => prev + 1);
    } else {
      // Finaliza a linha atual e passa para a próxima
      setDisplayedLines(prev => [...prev, line]);
      setCurrentLine('');
      setCharIndex(0);
      setLineIndex(prev => prev + 1);
    }
  };

  // Inicia o processo de digitação após o startDelay
  useEffect(() => {
    let typingInterval: NodeJS.Timeout;

    const startTyping = () => {
      // Inicia a digitação com um intervalo
      typingInterval = setInterval(() => {
        typeText();
      }, typingSpeed + Math.random() * 10);
    };

    // Aguarda o startDelay antes de começar
    const delayTimer = setTimeout(() => {
      startTyping();
    }, startDelay);

    // Limpeza
    return () => {
      clearTimeout(delayTimer);
      clearInterval(typingInterval);
    };
  }, [lineIndex, charIndex, typingSpeed, startDelay, commands]); // Dependências para reagir a mudanças

  // Controla o piscar do cursor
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
          <div
            key={index}
            className={`${line.includes('class') || line.includes('@') ? 'text-idea-orange' : line.includes('String') || line.includes('import') ? 'text-idea-blue' : line.includes('//') ? 'text-idea-green' : 'text-white'}`}
          >
            {line}
          </div>
        ))}
        <div className="flex">
          <span
            className={`${currentLine.includes('class') || currentLine.includes('@') ? 'text-idea-orange' : currentLine.includes('String') || currentLine.includes('import') ? 'text-idea-blue' : currentLine.includes('//') ? 'text-idea-green' : 'text-white'}`}
          >
            {currentLine}
          </span>
          <span
            className={`w-2 h-5 bg-white inline-block ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'} animate-terminal-cursor`}
          ></span>
        </div>
      </div>
    </div>
  );
};

export default Terminal;