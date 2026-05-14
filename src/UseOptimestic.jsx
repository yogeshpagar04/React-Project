import { useOptimistic, useState } from "react";

export const UseOptimistic = () => {
  const [messages, setMessages] = useState([
    "Welcome",
    "React useOptimistic Hook",
  ]);

  const [optimisticMessages, addOptimisticMessage] =
    useOptimistic(
      messages,
      (currentMessages, newMessage) => [
        ...currentMessages,
        {
          text: newMessage,
          sending: true,
        },
      ]
    );

  const handleSubmit = async (formData) => {
    const message = formData.get("message");

    if (!message) return;

    addOptimisticMessage(message);

    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    setMessages((prev) => [
      ...prev,
      message,
    ]);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>useOptimistic Hook</h1>

        <form action={handleSubmit} className="form">
          <input
            type="text"
            name="message"
            placeholder="Enter Message"
          />

          <button>Add</button>
        </form>

        <div className="message-box">
          {optimisticMessages.map((msg, index) => (
            <div className="message" key={index}>
              {typeof msg === "string"
                ? msg
                : msg.text}

              {msg.sending && (
                <span className="sending">
                  Sending...
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};