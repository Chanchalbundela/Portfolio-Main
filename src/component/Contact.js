import { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulate form submission success
    setSuccess(true);

    // Clear the form fields after successful submission
    setName("");
    setEmail("");
    setMessage("");

    // Hide success message after 3 seconds
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div id="Contacts" className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 flex items-center justify-center p-6 relative">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
        {/* Title */}
        <h2 className="text-4xl font-bold text-center text-blue-700 mb-8">
          Contact Me
        </h2>

        {/* Contact Info */}
        <div className="mb-8 text-center space-y-2">
          <p className="text-gray-700 text-lg">
            📧{" "}
            <a
              href="mailto:singhsabhishek23@gmail.com"
              className="text-blue-600 hover:underline"
            >
              singhsabhishek23@gmail.com
            </a>
          </p>
          <p className="text-gray-700 text-lg">
            📞{" "}
            <a
              href="tel:9569862364"
              className="text-blue-600 hover:underline"
            >
              +91 95698 62364
            </a>
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name Field */}
          <div>
            <label
              htmlFor="name"
              className="block text-gray-800 text-lg mb-2 font-medium"
            >
              Name:
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter your name"
            />
          </div>

          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-gray-800 text-lg mb-2 font-medium"
            >
              Email:
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter your email"
            />
          </div>

          {/* Message Field */}
          <div>
            <label
              htmlFor="message"
              className="block text-gray-800 text-lg mb-2 font-medium"
            >
              Message:
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows="4"
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Type your message here..."
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md"
            >
              Send Message
            </button>
          </div>
        </form>

        {/* Success Message */}
        {success && (
          <div className="mt-4 text-center text-green-600 font-medium animate-fade-in">
            ✅ Message sent successfully!
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;
