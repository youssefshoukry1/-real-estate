export default function Contact() {
  return (
    <div
      className="text-center p-6 py-20 lg:px-32 w-full overflow-hidden bg-white"
      id="Contact"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Contact
        <span className="underline underline-offset-4 decoration-1 font-light ml-2">
          With Us
        </span>
      </h1>

      <p className="text-center text-gray-500 mb-12 max-w-80 mx-auto">
        Ready to Make a Move? Let's Build Your Future Together
      </p>

      <form className="max-w-2xl mx-auto text-gray-700 pt-8 space-y-6">
        <div className="flex flex-wrap gap-4">
          <input
            className="w-full md:w-[48%] border border-gray-300 rounded-lg py-3 px-4 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition"
            name="Name"
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            className="w-full md:w-[48%] border border-gray-300 rounded-lg py-3 px-4 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition"
            name="Email"
            type="email"
            placeholder="Your Email"
            required
          />
        </div>

        <textarea
          className="w-full border border-gray-300 rounded-lg py-3 px-4 h-48 resize-none outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition"
          name="Message"
          placeholder="Message"
          required
        ></textarea>

        <button
          className="mt-4 bg-blue-600 text-white py-2 px-10 rounded-lg shadow-md hover:bg-blue-700 transition w-40 mx-auto block"
        >
          Submit
        </button>
      </form>
    </div>
  );
}