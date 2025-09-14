import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, ExternalLink } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="p-8 bg-gray-900 text-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Send /> Contact Me
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div>
          <p className="flex items-center gap-2 mb-4">
            <Mail /> gaurd@example.com
          </p>
          <p className="flex items-center gap-2 mb-4">
            <Phone /> +92-300-1234567
          </p>
          <p className="flex items-center gap-2 mb-4">
            <MapPin /> Islamabad, Pakistan
          </p>
          <div className="flex gap-4 mt-4">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              <Github className="hover:text-teal-400" />
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              <Linkedin className="hover:text-teal-400" />
            </a>
            <a href="#" target="_blank" rel="noreferrer">
              <ExternalLink className="hover:text-teal-400" />
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:outline-none"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:outline-none"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:outline-none"
            required
          ></textarea>
          <button
            type="submit"
            className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-4 rounded"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
