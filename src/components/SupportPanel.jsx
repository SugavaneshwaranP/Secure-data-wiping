import React, { useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, Mail, Phone, MessageSquare } from "lucide-react";

export default function SupportPanel() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <motion.div
      className="p-6 bg-white shadow-xl rounded-2xl border border-gray-200 min-h-[80vh] flex flex-col"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <h2 className="text-2xl font-bold flex items-center gap-2 mb-6 text-gray-800">
        <HelpCircle className="text-indigo-500" /> Support Center
      </h2>

      {/* Contact Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-4 bg-indigo-50 rounded-xl flex flex-col items-center text-center"
        >
          <Mail className="text-indigo-600 mb-2" size={28} />
          <p className="font-semibold">Email Us</p>
          <span className="text-sm text-gray-500">support@wipeapp.com</span>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-4 bg-green-50 rounded-xl flex flex-col items-center text-center"
        >
          <Phone className="text-green-600 mb-2" size={28} />
          <p className="font-semibold">Call Us</p>
          <span className="text-sm text-gray-500">+91 98765 43210</span>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-4 bg-yellow-50 rounded-xl flex flex-col items-center text-center"
        >
          <MessageSquare className="text-yellow-600 mb-2" size={28} />
          <p className="font-semibold">Live Chat</p>
          <span className="text-sm text-gray-500">Available 24/7</span>
        </motion.div>
      </div>

      {/* Support Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-50 rounded-xl p-6 shadow-sm flex-1 flex flex-col"
      >
        <h3 className="text-lg font-semibold mb-4">Send us a message</h3>
        <div className="space-y-4 flex-1">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="mt-4 w-full py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
        >
          Send Message
        </button>

        {submitted && (
          <motion.div
            className="mt-4 text-green-600 font-semibold text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            ✅ Your message has been sent. Our support team will contact you soon.
          </motion.div>
        )}
      </form>
    </motion.div>
  );
}
