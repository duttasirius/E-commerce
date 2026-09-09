import { useContext, useRef, useState } from "react";
import axios from "axios";
import { Bot, LoaderCircle, MessageCircle, Send, X } from "lucide-react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const welcomeMessage = {
  role: "assistant",
  text: "Hi! I’m Forever’s shopping assistant. I can help you find products, sizes, or answer store questions.",
  products: [],
};

const AIChatWidget = () => {
  const { backendUrl } = useContext(ShopContext);

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([welcomeMessage]);
  const [isSending, setIsSending] = useState(false);

  const inputRef = useRef(null);

  const toggleChat = () => {
    setIsOpen((open) => !open);

    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  const sendMessage = async (event) => {
    event.preventDefault();

    const message = input.trim();

    if (!message || isSending) return;

    const userMessage = {
      role: "user",
      text: message,
      products: [],
    };

    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput("");
    setIsSending(true);

    try {
      // Convert previous messages into the format expected by the backend.
      const history = messages.slice(1).map((item) => ({
        role: item.role === "assistant" ? "model" : "user",
        parts: [{ text: item.text }],
      }));

      // Product searches can involve a Gemini tool-selection call
      // plus the catalog lookup, so allow enough time for the backend.
      const { data } = await axios.post(
        `${backendUrl}/api/chat/message`,
        {
          message,
          history,
        },
        {
          timeout: 60000,
        },
      );

      if (!data.success) {
        throw new Error(data.message);
      }

      // Attach products to this specific assistant message.
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: data.reply || "I’m sorry, I couldn’t find an answer.",
          products: data.products || [],
        },
      ]);
    } catch (error) {
      const errorText =
        error.response?.data?.message || error.message || "Please try again.";

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: `Sorry, I can’t connect to the assistant right now. ${errorText}`,
          products: [],
        },
      ]);
    } finally {
      setIsSending(false);

      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 font-sans sm:bottom-7 sm:right-7">
      {/* Chat window */}
      {isOpen && (
        <section
          aria-label="AI shopping assistant"
          className="absolute bottom-16 right-0 flex h-[min(32rem,calc(100vh-7.5rem))] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl sm:bottom-18"
        >
          {/* Header */}
          <header className="flex items-center justify-between bg-black px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot size={21} aria-hidden="true" />

              <div>
                <p className="text-sm font-semibold">Forever AI Assistant</p>

                <p className="text-xs text-stone-300">Here to help you shop</p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleChat}
              className="rounded-full p-1 hover:bg-white/15"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </header>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-stone-50 p-4">
            {messages.map((item, index) => (
              <div
                key={`${item.role}-${index}`}
                className={`flex ${
                  item.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {/* Message + products wrapper */}
                <div
                  className={`flex max-w-[85%] flex-col gap-2 ${
                    item.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  {/* Message bubble */}
                  <p
                    className={`whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm leading-5 ${
                      item.role === "user"
                        ? "rounded-br-sm bg-black text-white"
                        : "rounded-bl-sm bg-white text-stone-700 shadow-sm ring-1 ring-stone-200"
                    }`}
                  >
                    {item.text}
                  </p>

                  {/* Product cards */}
                  {item.products && item.products.length > 0 && (
                    <div className="flex w-full flex-col gap-2">
                      {item.products.map((product) => (
                        <Link
                          key={product._id}
                          to={`/product/${product._id}`}
                          className="flex items-center gap-3 rounded-xl bg-white p-2 shadow-sm ring-1 ring-stone-200 transition hover:ring-stone-300"
                        >
                          <img
                            src={
                              Array.isArray(product.image)
                                ? product.image[0]
                                : product.image
                            }
                            alt={product.name}
                            className="h-14 w-14 flex-shrink-0 rounded-lg object-cover"
                          />

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-stone-800">
                              {product.name}
                            </p>

                            <p className="text-xs text-stone-500">
                              {product.category} · {product.subCategory}
                            </p>

                            <p className="text-sm font-semibold text-stone-900">
                              ${product.price}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Loading indicator */}
            {isSending && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-stone-600 shadow-sm ring-1 ring-stone-200">
                  <LoaderCircle
                    className="animate-spin"
                    size={17}
                    aria-label="Assistant is typing"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="flex gap-2 border-t border-stone-200 bg-white p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about products..."
              maxLength={500}
              className="min-w-0 flex-1 rounded-full border border-stone-300 px-4 py-2 text-sm outline-none transition focus:border-black"
              aria-label="Message the AI assistant"
            />

            <button
              type="submit"
              disabled={!input.trim() || isSending}
              className="rounded-full bg-black p-2.5 text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:bg-stone-300"
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}

      {/* Floating chat button */}
      <button
        type="button"
        onClick={toggleChat}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-white shadow-lg transition hover:scale-105 hover:bg-stone-700 focus:outline-none focus:ring-4 focus:ring-stone-300"
        aria-label={isOpen ? "Close AI chat" : "Open AI chat"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={25} /> : <MessageCircle size={25} />}
      </button>
    </div>
  );
};

export default AIChatWidget;
