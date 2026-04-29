"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">Contact Us</h1>
        <p className="text-xl text-gray-600">
          Have questions? We'd love to hear from you. Get in touch with our
          team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Contact Information */}
        {[
          {
            icon: "📞",
            title: "Phone",
            content: "+1 (800) CAR-HUB1",
            detail: "Available 24/7",
          },
          {
            icon: "✉️",
            title: "Email",
            content: "info@carhub.com",
            detail: "Response within 2 hours",
          },
          {
            icon: "📍",
            title: "Address",
            content: "123 Auto Street",
            detail: "Car City, CC 12345",
          },
        ].map((contact, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow-md p-6 text-center"
          >
            <div className="text-4xl mb-3">{contact.icon}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {contact.title}
            </h3>
            <p className="text-gray-700 font-semibold mb-1">
              {contact.content}
            </p>
            <p className="text-gray-600 text-sm">{contact.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Send us a Message
          </h2>

          {submitted && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-700 font-semibold">
                ✓ Message sent successfully!
              </p>
              <p className="text-green-600 text-sm">
                We'll get back to you shortly.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(555) 123-4567"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Subject
              </label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="vehicle">Vehicle Question</option>
                <option value="purchase">Purchase Assistance</option>
                <option value="feedback">Feedback</option>
                <option value="support">Customer Support</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Your message here..."
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* FAQ Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "How can I schedule a test drive?",
                a: 'Visit the vehicle details page and click "Schedule Test Drive" to book a time that works for you.',
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards, bank transfers, and offer flexible financing options.",
              },
              {
                q: "Are all vehicles inspected?",
                a: "Yes, every vehicle in our inventory has been thoroughly inspected and certified.",
              },
              {
                q: "Do you offer warranties?",
                a: "Yes, we offer comprehensive warranties on all vehicles. Details vary by vehicle age and condition.",
              },
              {
                q: "Can I trade in my old vehicle?",
                a: "Absolutely! Contact us to get an instant quote for your vehicle.",
              },
              {
                q: "What is your return policy?",
                a: "We offer a 30-day money-back guarantee on all vehicles with no questions asked.",
              },
            ].map((faq, idx) => (
              <details
                key={idx}
                className="bg-gray-50 rounded-lg p-4 cursor-pointer group"
              >
                <summary className="font-semibold text-gray-900 group-open:text-blue-600 transition">
                  {faq.q}
                </summary>
                <p className="text-gray-600 mt-3">{faq.a}</p>
              </details>
            ))}
          </div>

          {/* Info Box */}
          <div className="mt-8 bg-blue-50 rounded-lg p-6 border-l-4 border-blue-600">
            <h3 className="font-bold text-gray-900 mb-2">💡 Pro Tip</h3>
            <p className="text-gray-700">
              For faster service, have your vehicle ID or previous inquiry
              number ready when you contact us.
            </p>
          </div>
        </div>
      </div>

      {/* Office Hours */}
      <div className="mt-16 bg-gray-100 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Office Hours
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto text-center">
          <div>
            <h3 className="font-bold text-gray-900 mb-2">📅 Weekdays</h3>
            <p className="text-gray-600">9:00 AM - 6:00 PM EST</p>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-2">📅 Weekends</h3>
            <p className="text-gray-600">10:00 AM - 4:00 PM EST</p>
          </div>
        </div>
      </div>
    </div>
  );
}
