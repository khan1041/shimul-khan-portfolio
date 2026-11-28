

// import React, { useState, useRef, useEffect } from 'react';
// import axios from 'axios';

// const Chatbot = () => {
//   const [messages, setMessages] = useState([
//     { sender: 'bot', text: 'হ্যালো! আমি শিমুল খানের এআই অ্যাসিস্ট্যান্ট। কীভাবে সাহায্য করতে পারি?' }
//   ]);
//   const [input, setInput] = useState('');
//   const [loading, setLoading] = useState(false);
//   const chatEndRef = useRef(null);

//   // চ্যাটে নতুন মেসেজ আসলে অটোমেটিক নিচে স্ক্রোল করার জন্য
//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [messages]);

//   const handleSend = async (e) => {
//     e.preventDefault();
//     if (!input.trim()) return;

//     const userMessage = input;
    
//     // ১. ইউজারের মেসেজ স্ক্রিনে দেখানো
//     setMessages((prev) => [...prev, { sender: 'user', text: userMessage }]);
//     setInput('');
//     setLoading(true);

//     try {
//       // ২. Netlify redirects পাথ ব্যবহার করে n8n-এ সুরক্ষিতভাবে রিকোয়েস্ট পাঠানো
//       const response = await axios.post(
//         '/api-n8n/webhook/0f62727a-90ac-4523-a1f2-ad37b4cd7b2b/chat', 
//         {
//           action: "sendMessage",
//           chatInput: userMessage
//         },
//         {
//           headers: {
//             'Content-Type': 'application/json',
//             'Accept': 'application/json'
//           }
//         }
//       );

//       // ৩. n8n থেকে রেসপন্স ডাটা নেওয়া
//       const botReply = response.data.output || "দুঃখিত, আমি এই মুহূর্তে উত্তর দিতে পারছি না।";
      
//       // ৪. বটের রিপ্লাই স্ক্রিনে পুশ করা
//       setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);

//     } catch (error) {
//       console.error("n8n Connection Error:", error);
//       setMessages((prev) => [...prev, { sender: 'bot', text: 'সার্ভারে সমস্যা হচ্ছে, অনুগ্রহ করে আবার চেষ্টা করুন।' }]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed bottom-5 right-5 w-80 md:w-96 h-[450px] bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white rounded-2xl flex flex-col shadow-2xl overflow-hidden z-50">
//       {/* Header */}
//       <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-4 font-bold flex items-center gap-2">
//         <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
//         <span>Shimul AI Assistant</span>
//       </div>

//       {/* Messages Window */}
//       <div className="flex-1 p-4 overflow-y-auto space-y-3">
//         {messages.map((msg, index) => (
//           // এখানে ইউনিক আইডি জেনারেট করতে index ব্যবহার করা হয়েছে (Fixing warning from image_44e7e4.jpg)
//           <div key={`msg-${index}`} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
//             <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-slate-800 text-slate-200 rounded-tl-none'}`}>
//               {msg.text}
//             </div>
//           </div>
//         ))}
//         {loading && (
//           <div className="flex justify-start">
//             <div className="bg-slate-800 text-slate-400 p-3 rounded-2xl rounded-tl-none text-sm animate-pulse">
//               টাইপ করছে...
//             </div>
//           </div>
//         )}
//         <div ref={chatEndRef} />
//       </div>

//       {/* Input Form */}
//       <form onSubmit={handleSend} className="p-3 bg-slate-950/50 border-t border-slate-800 flex gap-2">
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="আপনার প্রশ্ন লিখুন..."
//           className="flex-1 bg-slate-800 text-white px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
//         />
//         <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 px-4 py-2 rounded-xl text-sm font-semibold transition">
//           Send
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Chatbot;