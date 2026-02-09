import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import botIcon from "../assets/bot.png";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hi! I'm Nithish's AI assistant. Ask me anything about his skills, experience, or projects!",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Knowledge base - Add your information here
  const knowledgeBase = {
    skills: {
      keywords: ["skill", "technology", "tech stack", "know", "language", "framework"],
      response: "I'm proficient in React, Node.js, AWS, MySQL, JavaScript, Python, CSS, and HTML. I specialize in building full-stack applications with a focus on clean, scalable code.",
    },
    experience: {
      keywords: ["experience", "work", "job", "company", "worked", "career"],
      response: "I'm currently a Software Engineer at Bizcloud Experts since June 2023. Previously, I completed an internship at BlueStocks. I have hands-on experience with AWS services, React development, and OCR solutions.",
    },
    projects: {
      keywords: ["project", "built", "created", "portfolio", "work"],
      response: "I've worked on several projects including:\n• ICAT - AWS backend integrations for logistics\n• Field Manager - React frontend with booking features\n• Legacy Healing OCR - Multi-page document processing\n• Expense Tracker - OCR-based reimbursement system",
    },
    contact: {
      keywords: ["contact", "email", "reach", "hire", "available"],
      response: "You can reach me through the Contact button at the bottom right of the page, or connect with me on LinkedIn, GitHub, or via email!",
    },
    education: {
      keywords: ["education", "study", "degree", "university", "college"],
      response: "I have a strong educational background in Computer Science with a focus on full-stack development and cloud technologies.",
    },
    location: {
      keywords: ["location", "where", "based", "live"],
      response: "I'm based in India and available for remote opportunities worldwide.",
    },
    aws: {
      keywords: ["aws", "amazon", "cloud"],
      response: "I have extensive experience with AWS services including Lambda, S3, EC2, and API Gateway. I've worked on logistics workflows and backend integrations using AWS.",
    },
    react: {
      keywords: ["react", "frontend", "ui"],
      response: "I'm skilled in React development, including hooks, state management, and building responsive UIs. I've created multiple production applications using React.",
    },
  };

  const quickQuestions = [
    "What are your skills?",
    "Tell me about your experience",
    "What projects have you built?",
    "How can I contact you?",
  ];

  const getBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    // Check each knowledge category
    for (const [, data] of Object.entries(knowledgeBase)) {
      if (data.keywords.some((keyword) => lowerMessage.includes(keyword))) {
        return data.response;
      }
    }

    // Default response
    return "I'm not sure about that. Try asking about my skills, experience, projects, or how to contact me!";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = { type: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    // Get bot response
    setTimeout(() => {
      const botResponse = {
        type: "bot",
        text: getBotResponse(input),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 500);

    setInput("");
  };

  const handleQuickQuestion = (question) => {
    setInput(question);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-50 bg-bg border-2 border-accent hover:bg-accent/10 transition-all rounded-full p-3 sm:p-4 shadow-lg"
        aria-label="Open chatbot"
      >
        <img src={botIcon} alt="Chat" className="w-6 h-6 sm:w-8 sm:h-8" />
      </button>

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-16 sm:bottom-24 left-4 sm:left-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-w-[calc(100vw-2rem)] bg-bg border border-muted/20 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-accent text-black px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
              <div className="flex items-center gap-2 sm:gap-3">
                <img src={botIcon} alt="Bot" className="w-6 h-6 sm:w-8 sm:h-8" />
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">Nithish AI</h3>
                  <p className="text-[10px] sm:text-xs opacity-80">Ask me anything!</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-black hover:opacity-70 text-xl sm:text-2xl"
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div className="h-64 sm:h-96 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-[#0f0f0f]">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm ${
                      msg.type === "user"
                        ? "bg-accent text-black"
                        : "bg-bg border border-muted/20 text-white"
                    }`}
                  >
                    <p className="text-xs sm:text-sm whitespace-pre-line">{msg.text}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            {messages.length === 1 && (
              <div className="px-4 py-2 bg-[#0f0f0f] border-t border-muted/10">
                <p className="text-xs text-muted mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuickQuestion(q)}
                      className="text-xs px-3 py-1 bg-bg border border-accent/30 rounded-full hover:border-accent transition-colors text-accent"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-3 sm:p-4 bg-bg border-t border-muted/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-[#0f0f0f] border border-muted/20 rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-accent"
                />
                <button
                  onClick={handleSend}
                  className="bg-accent text-black px-3 sm:px-4 py-2 rounded-lg hover:opacity-90 transition-opacity font-medium text-xs sm:text-sm"
                >
                  Send
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
