import React, { useRef, useState } from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [isSending, setIsSending] = useState(false);

  const fromRef = useRef();

  const sendEmail = async (e) => {
    e.preventDefault();

    setIsSending(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        fromRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      alert("Email Sent Successfully");
      fromRef.current.reset();
    } catch (error) {
      console.log(error);
      alert("Failed to send email");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="px-6 md:px-16 lg:px-24 py-10">
      {/* Title */}
      <div className="text-center mb-12">
        <Title text1={"CONTACT"} text2={"US"} />
      </div>

      {/* Contact Section */}
      <div className="flex flex-col md:flex-row gap-10 items-center">
        {/* Image */}
        <div className="w-full md:w-1/2">
          <img
            src={assets.contact_img}
            alt="Contact"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>

        {/* Contact Information */}
        <div className="w-full md:w-1/2 bg-white border rounded-2xl p-6 shadow-md space-y-5 text-gray-700">
          <h2 className="text-2xl font-semibold text-black">Get In Touch</h2>

          <p>
            📍 <span className="font-semibold">Address:</span>
            <br />
            123 Fashion Street, Kolkata, West Bengal, India – 700001
          </p>

          <p>
            📞 <span className="font-semibold">Phone:</span>
            <br />
            +91 98765 43210
          </p>

          <p>
            📧 <span className="font-semibold">Email:</span>
            <br />
            support@yourstore.com
          </p>

          <p>
            🕒 <span className="font-semibold">Working Hours:</span>
            <br />
            Monday - Saturday
            <br />
            10:00 AM - 8:00 PM
          </p>

          <p>
            🚚 <span className="font-semibold">Delivery Support:</span>
            <br />
            Fast and secure delivery across India.
          </p>

          <p>
            💬 <span className="font-semibold">Customer Support:</span>
            <br />
            We're here to assist with orders, returns, refunds, and product
            inquiries.
          </p>

          <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition duration-300">
            Know More
          </button>
        </div>
      </div>

      {/* Send Us A Message */}
      <div className="mt-16 max-w-4xl mx-auto bg-white border rounded-2xl shadow-md p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-semibold text-black">
            Send Us a Message
          </h2>

          <p className="text-gray-500 mt-2">
            Have a question or feedback? We'd love to hear from you.
          </p>
        </div>

        <form ref={fromRef} onSubmit={sendEmail} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                name="from_name"
                className="w-full border rounded-lg px-4 py-3 outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                name="from_email"
                placeholder="Enter your email"
                className="w-full border rounded-lg px-4 py-3 outline-none focus:border-black"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Message
            </label>

            <textarea
              rows="6"
              name="message"
              placeholder="Write your message here..."
              className="w-full border rounded-lg px-4 py-3 outline-none resize-none focus:border-black"
            ></textarea>
          </div>

          <button
            disabled={isSending}
            type="submit"
            className="w-full md:w-auto bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition duration-300"
          >
            {isSending ? "Sending" : "Send us a Message"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
