import { useState } from "react";
import axios from "axios";
import {
  FiMail,
  FiPhoneCall,
  FiMapPin,
  FiSend,
  FiMessageCircle,
  FiClock,
} from "react-icons/fi";
import { toast } from "sonner";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/api/contact`,
      formData
    );

    if (response.data.success) {
      toast.success("Your message has been sent successfully!");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }
  } catch (error) {
    console.error("Contact Form Error:", error);

    toast.error(
      error.response?.data?.message ||
        "Unable to send your message. Please try again."
    );
  }
};

  const contactDetails = [
    {
      icon: FiMail,
      title: "Email Us",
      value: "Send us your queries",
      description: "For general questions and assistance",
    },
    {
      icon: FiPhoneCall,
      title: "Call Us",
      value: "0123-245-678",
      description: "Customer assistance",
    },
    {
      icon: FiMapPin,
      title: "Our Promise",
      value: "Style delivered to you.",
      description: "A better online shopping experience",
    },
    {
      icon: FiClock,
      title: "Customer Support",
      value: "We're here to help",
      description: "Share your questions through the contact form",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f7ff]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#171326] px-5 py-20 text-white sm:px-8 lg:py-28">

        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-fuchsia-600/20 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
            <FiMessageCircle />
            Get In Touch
          </span>

          <h1 className="mt-7 text-4xl font-extrabold sm:text-5xl lg:text-6xl">
            We'd love to
            <span className="block bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
              hear from you.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base">
            Have a question about AUREN? Need assistance or want to share
            your feedback? Get in touch with us.
          </p>

        </div>
      </section>

      {/* Contact Content */}
      <section className="px-5 py-16 sm:px-8 lg:py-24">

        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-5">

          {/* Contact Information */}
          <div className="lg:col-span-2">

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
              Contact Information
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight">
              Let's start a
              <span className="block text-purple-600">
                conversation.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-500">
              We're always interested in hearing from our visitors.
              Reach out to us for questions, feedback or general enquiries
              about the AUREN platform.
            </p>

            <div className="mt-9 space-y-4">

              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-2xl border border-purple-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-100/60"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-xl text-purple-600">
                      <Icon />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-gray-900">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm font-semibold text-purple-700">
                        {item.value}
                      </p>

                      <p className="mt-1 text-xs leading-5 text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100/50 sm:p-9 lg:col-span-3">

            <div className="mb-8">

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
                Send a Message
              </span>

              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                How can we help you?
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Fill out the form below and share your message with us.
              </p>

            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition-all focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition-all focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </div>

              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your message about?"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition-all focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="6"
                  required
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition-all focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-purple-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Send Message
                <FiSend className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>

            </form>

          </div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white px-5 py-16 text-center sm:px-8">

        <h2 className="text-2xl font-extrabold sm:text-3xl">
          Thank you for choosing AUREN.
        </h2>

        <p className="mt-4 text-sm text-gray-500">
          Your interest and feedback help us improve the platform.
        </p>

      </section>

    </main>
  );
};

export default ContactUs;