import React, { useState, useRef, useEffect } from 'react';
import { Language, Message } from '../types';
import { TRANSLATIONS } from '../data';
import { useMenu } from '../context/MenuContext';
import { Sparkles, Send, RefreshCw } from 'lucide-react';

interface SommelierTabProps {
  currentLanguage: Language;
  chatHistory: Message[];
  onUpdateHistory: (history: Message[] | ((prev: Message[]) => Message[])) => void;
}

export default function SommelierTab({ currentLanguage, chatHistory, onUpdateHistory }: SommelierTabProps) {
  const strings = TRANSLATIONS[currentLanguage].sommelier;
  const { wines, foods } = useMenu();
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isLoading]);

  const quickPrompts = {
    ES: [
      '¿Qué espumoso me recomendás para empezar?',
      '¿Qué marida con el Hot Dog de langostinos?',
      '¿De qué se trata el Happy Hour 2x1?',
      'Quiero un Pét-Nat natural y salvaje'
    ],
    PT: [
      'Qual espumante você me recomenda para começar?',
      'O que harmoniza com o Hot Dog de camarão?',
      'Como funciona o Happy Hour 2x1?',
      'Quero um Pét-Nat natural bem fresco'
    ],
    EN: [
      'What sparkling do you recommend to start with?',
      'What pairs best with the Royal Shrimp Hot Dog?',
      'Tell me about the 2x1 Happy Hour',
      'I want a wild, natural Pet-Nat'
    ],
    RU: [
      'Что порекомендуете для начала вечера?',
      'Что идеально подойдет к хот-догу с креветками?',
      'Расскажите про акцию Happy Hour 2x1',
      'Хочу попробовать натуральный дикий пет-нат'
    ]
  }[currentLanguage] || [];

  const handleSendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: trimmed,
      timestamp: new Date()
    };

    onUpdateHistory((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Build history for backend
      const formattedHistory = chatHistory.map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: m.text
      }));

      const disabledWineIds = wines.filter((w) => Boolean(w.hidden || w.disabled)).map((w) => w.id);
      const disabledFoodIds = foods.filter((f) => Boolean(f.hidden || (f as any).disabled)).map((f) => f.id);
      const wineOverrides = wines.map((w) => ({
        id: w.id,
        price: w.price ?? null,
        glassPrice: w.glassPrice ?? null,
        hidden: Boolean(w.hidden || w.disabled),
        isSoloHoy: Boolean(w.isSoloHoy),
      }));
      const foodOverrides = foods.map((f) => ({
        id: f.id,
        price: f.price,
        hidden: Boolean(f.hidden || (f as any).disabled),
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: formattedHistory,
          language: currentLanguage,
          disabledWineIds,
          disabledFoodIds,
          wineOverrides,
          foodOverrides
        })
      });

      const data = await res.json();
      const botReply = data.response || data.reply || 'Salud! ¿En qué más puedo orientarte?';

      const botMessage: Message = {
        id: 'msg-bot-' + Date.now(),
        sender: 'bot',
        text: botReply,
        timestamp: new Date()
      };

      onUpdateHistory((prev) => [...prev, botMessage]);
    } catch (err) {
      const firstAvailableWine = wines.find((w) => !w.hidden && !w.disabled);
      const wineSuggestion = firstAvailableWine ? ` ${firstAvailableWine.name.replace(/\n/g, ' ')}!` : '!';
      const errorMessage: Message = {
        id: 'msg-err-' + Date.now(),
        sender: 'bot',
        text: currentLanguage === 'RU'
          ? `Прошу прощения, связь с погребом временно прервана. Вы можете выбрать напиток прямо в нашем винном меню, например,${wineSuggestion}`
          : `Disculpas, hubo un problema de conexión con la cava. ¡Podés consultar las opciones disponibles en nuestra carta, por ejemplo,${wineSuggestion}`,
        timestamp: new Date()
      };
      onUpdateHistory((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-brand-beige relative" id="sommelier-tab-view">
      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide pb-20" id="chat-messages-container">
        {/* Optional small clear history button */}
        {chatHistory.length > 0 && (
          <div className="flex justify-end pb-1">
            <button
              onClick={() => onUpdateHistory([])}
              className="inline-flex items-center space-x-1 text-[10px] font-sans text-brand-charcoal/50 hover:text-brand-charcoal bg-white/80 border border-brand-charcoal/10 rounded-full px-2.5 py-1 transition-colors cursor-pointer shadow-2xs"
              title="Reiniciar chat"
            >
              <RefreshCw className="w-3 h-3" />
              <span>
                {currentLanguage === 'RU'
                  ? 'Очистить диалог'
                  : currentLanguage === 'EN'
                  ? 'Clear chat'
                  : 'Reiniciar chat'}
              </span>
            </button>
          </div>
        )}

        {/* Welcome greeting banner */}
        <div className="bg-white/90 border border-brand-charcoal/10 rounded-2xl p-4 shadow-xs flex items-start space-x-3">
          <div className="w-7 h-7 rounded-full bg-amber-400/20 text-amber-900 flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div className="text-xs font-sans text-brand-charcoal leading-relaxed space-y-2">
            <p className="font-semibold text-brand-charcoal">{strings.greeting}</p>
            <p className="text-[11px] text-brand-charcoal/70">
              {currentLanguage === 'RU'
                ? 'Спросите меня о сортах винограда, терруарах Мендосы, сочетаниях блюд или часах Happy Hour 2x1!'
                : currentLanguage === 'EN'
                ? 'Ask me about grape varieties, Mendoza terroirs, food pairings, or our 2x1 Happy Hour!'
                : '¡Preguntame sobre cepas, terruños, maridajes o nuestro Happy Hour 2x1!'}
            </p>
          </div>
        </div>

        {/* Quick Suggestion Chips */}
        {chatHistory.length === 0 && (
          <div className="space-y-2 pt-2">
            <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-brand-charcoal/50 px-1">
              {strings.suggestionAlert}
            </span>
            <div className="flex flex-col space-y-1.5">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  className="text-left font-sans text-xs bg-white border border-brand-charcoal/10 hover:border-brand-red/40 hover:bg-brand-beige/50 text-brand-charcoal px-3 py-2 rounded-xl transition-all duration-200 shadow-xs cursor-pointer active:scale-[0.99]"
                >
                  "{prompt}"
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat History Messages */}
        {chatHistory.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex ${isUser ? 'justify-end' : 'justify-start'} items-end space-x-2`}
            >
              {!isUser && (
                <div className="w-6 h-6 rounded-full bg-brand-charcoal text-white flex items-center justify-center text-[10px] shrink-0 font-serif">
                  B
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 shadow-xs text-xs font-sans leading-relaxed whitespace-pre-wrap ${
                  isUser
                    ? 'bg-brand-charcoal text-white rounded-br-xs'
                    : 'bg-white text-brand-charcoal border border-brand-charcoal/10 rounded-bl-xs'
                }`}
              >
                {msg.text}
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-center space-x-2 text-xs font-sans text-brand-charcoal/60 bg-white/70 border border-brand-charcoal/10 rounded-xl px-3 py-2 w-fit">
            <Sparkles className="w-3.5 h-3.5 animate-spin text-brand-red" />
            <span>{strings.thinking}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Floating Rounded Input Pill without white edge-to-edge background */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 sm:absolute sm:bottom-5 sm:left-1/2 sm:-translate-x-1/2 w-[calc(100%-1.5rem)] max-w-sm z-30 pointer-events-none px-1">
        <form
          onSubmit={handleFormSubmit}
          className="pointer-events-auto flex items-center space-x-2 bg-white/95 backdrop-blur-md border border-brand-charcoal/20 shadow-lg rounded-full pl-4 pr-1.5 py-1.5 transition-all duration-200 focus-within:border-brand-red focus-within:ring-1 focus-within:ring-brand-red/30"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={strings.placeholder}
            className="flex-1 bg-transparent py-1 text-xs font-sans text-brand-charcoal placeholder:text-brand-charcoal/40 focus:outline-hidden"
            id="sommelier-chat-input"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="w-8 h-8 rounded-full bg-brand-charcoal hover:bg-brand-red disabled:opacity-30 disabled:hover:bg-brand-charcoal text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer shrink-0"
            id="sommelier-chat-send"
            title={currentLanguage === 'RU' ? 'Отправить' : 'Enviar'}
          >
            <Send className="w-3.5 h-3.5 transform translate-x-px" />
          </button>
        </form>
      </div>
    </div>
  );
}
