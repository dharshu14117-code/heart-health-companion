import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

interface Message {
  role: 'user' | 'bot';
  content: string;
}

const botResponses: Record<string, { en: string; ta: string }> = {
  'heart attack': {
    en: 'Heart attack symptoms can vary, especially in women. Common signs include chest pain, shortness of breath, cold sweats, nausea, and jaw/arm pain. Women may also experience unusual fatigue, dizziness, and upper back pain. If you suspect a heart attack, call emergency services (108) immediately.',
    ta: 'இதய அடைப்பு அறிகுறிகள் மாறுபடலாம், குறிப்பாக பெண்களில். பொதுவான அறிகுறிகளில் மார்பு வலி, மூச்சுத் திணறல், குளிர் வியர்வை, குமட்டல் மற்றும் தாடை/கை வலி ஆகியவை அடங்கும். நீங்கள் இதய அடைப்பு என சந்தேகித்தால், உடனடியாக 108 அழைக்கவும்.',
  },
  'risk factors': {
    en: 'Key heart disease risk factors include: high blood pressure, diabetes, high cholesterol, smoking, obesity, physical inactivity, family history, stress, and for women specifically — PCOS, early menopause, pregnancy complications, and hormonal changes.',
    ta: 'முக்கிய இதய நோய் அபாய காரணிகள்: உயர் இரத்த அழுத்தம், நீரிழிவு, அதிக கொழுப்பு, புகைபிடித்தல், உடல் பருமன், உடல் செயல்பாடின்மை, குடும்ப வரலாறு, மன அழுத்தம். பெண்களுக்கு — PCOS, ஆரம்ப மாதவிடாய் நிறுத்தம், கர்ப்ப சிக்கல்கள்.',
  },
  'prevention': {
    en: 'To prevent heart disease: 1) Exercise 30+ minutes daily, 2) Eat a heart-healthy diet (fruits, vegetables, whole grains), 3) Maintain healthy weight, 4) Don\'t smoke, 5) Manage stress, 6) Control blood pressure and cholesterol, 7) Get regular health screenings.',
    ta: 'இதய நோயை தடுக்க: 1) தினமும் 30+ நிமிடங்கள் உடற்பயிற்சி, 2) இதய ஆரோக்கிய உணவு, 3) ஆரோக்கியமான எடையை பராமரிக்கவும், 4) புகைபிடிக்காதீர்கள், 5) மன அழுத்தத்தை நிர்வகிக்கவும், 6) இரத்த அழுத்தம் மற்றும் கொழுப்பை கட்டுப்படுத்தவும்.',
  },
  'women': {
    en: 'Women often experience different heart attack symptoms than men. Instead of classic crushing chest pain, women may have: unusual fatigue, nausea, jaw pain, back pain, shortness of breath, and dizziness. These "atypical" symptoms lead to delayed diagnosis. PCOS, pregnancy complications, and early menopause also increase risk.',
    ta: 'பெண்கள் ஆண்களை விட வேறுபட்ட இதய அடைப்பு அறிகுறிகளை அனுபவிக்கின்றனர். வழக்கமான மார்பு வலிக்கு பதிலாக, பெண்கள் அசாதாரண சோர்வு, குமட்டல், தாடை வலி, முதுகு வலி, மூச்சுத் திணறல் ஆகியவற்றை அனுபவிக்கலாம்.',
  },
};

const ChatBot = () => {
  const { lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', content: t('chat.greeting', lang) },
  ]);
  const [input, setInput] = useState('');

  const getBotResponse = (userMsg: string): string => {
    const lower = userMsg.toLowerCase();
    for (const [keyword, responses] of Object.entries(botResponses)) {
      if (lower.includes(keyword) || lower.includes(keyword.split(' ')[0])) {
        return responses[lang];
      }
    }
    // Check Tamil keywords
    if (lower.includes('இதய') || lower.includes('வலி') || lower.includes('அபாய')) {
      return botResponses['heart attack'][lang];
    }
    if (lower.includes('தடு') || lower.includes('prevent')) {
      return botResponses['prevention'][lang];
    }
    return lang === 'en'
      ? 'I can help with questions about heart attack symptoms, risk factors, prevention, and women\'s heart health. Try asking about any of these topics!'
      : 'இதய அடைப்பு அறிகுறிகள், அபாய காரணிகள், தடுப்பு மற்றும் பெண்களின் இதய ஆரோக்கியம் பற்றி கேளுங்கள்!';
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);

    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', content: getBotResponse(userMsg) }]);
    }, 600);
  };

  return (
    <>
      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-primary text-primary-foreground p-4 rounded-full shadow-xl"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-80 md:w-96 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary text-primary-foreground p-4 flex items-center gap-3">
              <MessageCircle className="h-5 w-5" />
              <span className="font-semibold">{t('chat.title', lang)}</span>
            </div>

            {/* Messages */}
            <div className="h-72 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-md'
                        : 'bg-muted text-foreground rounded-bl-md'
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-border flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t('chat.placeholder', lang)}
                className="flex-1 bg-muted text-foreground rounded-xl px-4 py-2 text-sm border-0 focus:ring-2 focus:ring-ring outline-none"
              />
              <button
                onClick={handleSend}
                className="bg-primary text-primary-foreground p-2 rounded-xl"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
