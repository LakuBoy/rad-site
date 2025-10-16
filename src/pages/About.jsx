import React from "react";

const teamMembers = [
  {
    id: 1,
    name: "DJ Sam",
    role: "Morning Show Host",
    image: "https://via.placeholder.com/150",
  },
  {
    id: 2,
    name: "DJ Amy",
    role: "Evening Chill Host",
    image: "https://via.placeholder.com/150",
  },
  {
    id: 3,
    name: "Alex K",
    role: "Tech & Music Reporter",
    image: "https://via.placeholder.com/150",
  },
];

const About = () => {
  return (
    <div className="min-h-screen pb-20 p-6 flex flex-col gap-12">
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-cyan-600 mb-4">
          About EyeRadio
        </h1>
        <p className="text-lg md:text-xl text-cyan-500">
          RadioWave is your go-to source for live music, engaging shows, and
          up-to-date news. We bring the community together through sound, energy,
          and culture.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div className="p-6 border-l-4 border-yellow-400 bg-white  shadow-xl rounded-lg">
          <h2 className="text-2xl font-bold text-blue-600 mb-2">Our Mission</h2>
          <p className="text-cyan-500">
            To connect listeners worldwide with quality music, live shows, and
            meaningful stories that inspire and entertain.
          </p>
        </div>
        <div className="p-6 border-l-4 border-yellow-400 bg-white shadow-md rounded-lg">
          <h2 className="text-2xl font-bold text-blue-600 mb-2">Our Vision</h2>
          <p className="text-cyan-500">
            To be the leading digital radio platform blending music, news, and
            culture for every listener, everywhere.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white shadow-xl rounded-lg p-4 flex flex-col items-center text-center hover:shadow-lg transition"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 rounded-full object-cover mb-4"
              />
              <h3 className="text-xl font-semibold text-blue-600">
                {member.name}
              </h3>
              <p className="text-cyan-500">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call-to-Action */}
      <section className="text-center mt-12">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-600 mb-4">
          Stay Connected
        </h2>
        <p className="text-cyan-500 mb-4">
          Follow us on social media and subscribe to our newsletter to never
          miss updates!
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="#"
            className="bg-yellow-400 text-black px-6 py-2 rounded-full font-semibold hover:bg-yellow-300 transition"
          >
            Subscribe
          </a>
          <a
            href="#"
            className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-500 transition"
          >
            Follow Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
