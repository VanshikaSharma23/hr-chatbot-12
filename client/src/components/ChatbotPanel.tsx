import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Trash2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const DUMMY_QUESTIONS = [
  "How to apply for leave?",
  "What are company policies?",
  "Benefits information?",
  "Contact HR department?",
];

export default function ChatbotPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your HR assistant. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isActive, setIsActive] = useState(true);
  const scrollBottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollBottomRef.current) {
      scrollBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSendMessage = (customText?: string) => {
    const messageText = customText || inputValue.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `You asked: "${messageText}". Thank you for your question — I'll get the relevant information for you shortly.`,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 800);

    setInputValue("");
  };

  const handleQuestionClick = (question: string) => {
    handleSendMessage(question);
  };

  const handleClearChat = () => {
    if (confirm("Are you sure you want to delete all messages?")) {
      setMessages([
        {
          id: "1",
          text: "Hello! I'm your HR assistant. How can I help you today?",
          sender: "bot",
          timestamp: new Date(),
        },
      ]);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Button
              size="icon"
              onClick={() => setIsOpen(true)}
              data-testid="button-open-chat"
              className="w-14 h-14 rounded-full shadow-xl hover:shadow-2xl transition-shadow"
            >
              <MessageCircle className="w-6 h-6" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Mobile Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Chat Window */}
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={cn(
                "fixed z-50 bg-card border shadow-2xl overflow-hidden",
                "bottom-2 right-2 md:right-6 md:bottom-6",
                "w-[95%] md:w-96",
                // ↓ reduced height so close button always visible
                "h-[calc(100vh-6rem)] md:h-[520px]",
                "rounded-2xl flex flex-col"
              )}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-t-2xl">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Circle
                      className={cn(
                        "w-2 h-2 fill-current",
                        isActive ? "text-green-400" : "text-red-400"
                      )}
                    />
                    <span className="text-sm font-medium">
                      {isActive ? "Active" : "Offline"}
                    </span>
                  </div>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setIsOpen(false)}
                  data-testid="button-close-chat"
                  className="hover:bg-primary/20 text-primary-foreground rounded-full"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "flex flex-col gap-1",
                        message.sender === "user" ? "items-end" : "items-start"
                      )}
                    >
                      <div
                        className={cn(
                          "rounded-2xl px-4 py-2 max-w-[80%]",
                          message.sender === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        )}
                      >
                        <p className="text-sm leading-relaxed">
                          {message.text}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground px-2">
                        {formatTime(message.timestamp)}
                      </span>
                    </div>
                  ))}
                  <div ref={scrollBottomRef} />
                </div>
              </ScrollArea>

              {/* Dummy Questions */}
              <div className="p-4 border-t bg-muted/30">
                <p className="text-xs text-muted-foreground mb-2">
                  Quick questions:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {DUMMY_QUESTIONS.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuestionClick(question)}
                      data-testid={`button-question-${index}`}
                      className="text-left text-xs p-3 rounded-lg border hover:bg-muted transition-all"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="p-4 border-t bg-background">
                <div className="flex items-center gap-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) =>
                      e.key === "Enter" && handleSendMessage()
                    }
                    placeholder="Type your message..."
                    data-testid="input-message"
                    className="flex-1 rounded-full"
                  />
                  <Button
                    size="icon"
                    onClick={() => handleSendMessage()}
                    data-testid="button-send"
                    className="rounded-full"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleClearChat}
                    data-testid="button-delete-chat"
                    className="rounded-full"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

