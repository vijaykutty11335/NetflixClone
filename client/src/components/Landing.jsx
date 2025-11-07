import React, { useState, useEffect } from "react";

const Landing = () => {

  const [signinPopup, setSigninPopup] = useState(false);
  const [registerPopup, setRegisterPopup] = useState(false);

  const handleSignIn = () => {
    setSigninPopup(true);
    setRegisterPopup(false);
  }

  const handleRegister = () => {
    setRegisterPopup(true);
    setSigninPopup(false);
  }

  useEffect(() => {
    if (signinPopup || registerPopup) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [signinPopup, registerPopup]);

  const trending = [
    "angelsFallen.jpg",
    "Chrismas.jpg",
    "NothingIsImpossible.jpg",
    "romeo-s3.jpg",
    "theBody.jpg",
  ]

  const moreReasons = [
    {
      title: "Enjoy on your TV",
      text: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
    },
    {
      title: "Download your shows to watch offline",
      text: "Save your favourites easily and always have something to watch.",
    },
    {
      title: "Watch everywhere",
      text: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
    },
    {
      title: "Create profiles for kids",
      text: "Send kids on adventures with their favourite characters in a space made just for them — free with your membership.",
    },
  ]

  const faqs = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices. You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!",
    },
    {
      question: "How much does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.",
    },
    {
      question: "Where can I watch?",
      answer:
        "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles. You can also download your favourite shows with the iOS or Android app. Use downloads to watch while you are on the go and without an internet connection. Take Netflix with you anywhere.",
    },
    {
      question: "How do I cancel?",
      answer:
        "Netflix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.",
    },
    {
      question: "What can I watch on Netflix?",
      answer:
        "Netflix has an extensive library of feature films, documentaries, shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.",
    },
    {
      question: "Is Netflix good for kids?",
      answer:
        "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space. Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you do not want kids to see.",
    },
  ];

  return (
    <>
      <div className="relative w-full h-screen overflow-hidden">
        <img
          className="w-full h-full object-cover brightness-[45%]"
          src="/bg-img.jpg"
          alt="Background"
        />
        <div className="absolute inset-0 bg-black/40"></div>

        <nav className="absolute top-0 left-0 w-full p-3 md:p-4 flex items-center justify-between z-30 bg-transparent">
          <img
            className="w-[120px] md:w-[165px] ml-4 md:ml-[8%]"
            src="/logo.png"
            alt="Netflix Logo"
          />

          <div className="flex items-center gap-3 md:gap-4 mr-4 md:mr-[8%]">
            <select className="bg-[#161616] bg-opacity-60 border border-gray-500 text-white px-2 md:px-6 py-1 md:py-1 rounded text-sm md:text-base">
              <option value="eng">English</option>
              <option value="tam">தமிழ்</option>
              <option value="hin">हिन्दी</option>
            </select>

            <button
              className="bg-[#E50914] text-white font-semibold px-2 py-1 md:px-4 md:py-1 rounded-md hover:bg-[#F40612] transition text-sm md:text-base"
              onClick={handleSignIn}
            >
              Sign In
            </button>

          </div>
        </nav>


        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center max-w-[700px] w-[90%] md:w-[70%] text-white z-30">
          <h1 className="text-3xl md:text-[55px] font-extrabold mb-4 leading-tight">
            Unlimited movies, shows, and more
          </h1>
          <h3 className="text-base md:text-lg font-semibold mb-3">
            Starts at ₹149. Cancel at any time.
          </h3>
          <h5 className="text-sm md:text-base font-light mb-3">
            Ready to watch? Enter your email to create or restart your membership.
          </h5>

          <div className="flex flex-col md:flex-row justify-center items-center gap-3">
            <input
              type="text"
              placeholder="Email Address"
              className="p-3 md:p-4 w-full md:w-1/2 bg-[#161616] border border-gray-500 text-white rounded-sm focus:border-white outline-none"
            />
            <button className="md:px-8 py-3 md:py-4 bg-[#E50914] w-[50%] md:w-auto text-white text-lg md:text-xl font-semibold rounded-md hover:bg-[#F40612] transition">
              Get Started &gt;
            </button>
          </div>
        </div>

        {signinPopup && (
          <>
            <div
              className="fixed inset-0 bg-black/5 backdrop-blur-[5px] z-40"
              onClick={() => setSigninPopup(false)}
            ></div>

            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px]
      z-50 bg-white w-[90%] md:w-[400px] p-6 rounded-md shadow-2xl">

              <button
                className="absolute top-2 right-3 text-black text-lg font-bold cursor-pointer"
                onClick={() => setSigninPopup(false)}
              >
                ✖
              </button>

              <div className="flex justify-center mb-4">
                <img
                  className="w-[60px] md:w-[70px]"
                  src="/N.png"
                  alt="Netflix N Logo"
                />
              </div>

              <h2 className="text-black text-xl md:text-2xl font-bold text-center mb-4">Welcome back</h2>

              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-2 md:p-3 mb-3 bg-gray-300 text-black border border-gray-300 
        rounded focus:outline-none focus:border-black placeholder:text-sm"
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full p-2 md:p-3 mb-3 bg-gray-300 text-black border border-gray-300 
        rounded focus:outline-none focus:border-black placeholder:text-sm"
              />

              <button className="w-full bg-black py-2 md:py-3 text-white font-semibold rounded mb-3 hover:bg-[#161616] transition">
                Sign In
              </button>

              <p className="text-gray-600 text-sm text-center">
                New to Netflix?{" "}
                <span className="text-black font-semibold cursor-pointer hover:underline" onClick={handleRegister}>
                  Sign up
                </span>
              </p>
            </div>
          </>
        )}

        {registerPopup && (
          <>
            <div className="fixed inset-0 bg-black/5 backdrop-blur-[5px] z-40">
            </div>

            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px]
      z-50 bg-white w-[90%] md:w-[400px] p-6 rounded-md shadow-2xl">
              <button
                className="absolute top-2 right-3 text-black text-lg font-bold cursor-pointer"
                onClick={() => setRegisterPopup(false)}
              >
                ✖
              </button>

              <div className="flex justify-center mb-4">
                <img
                  className="w-[60px] md:w-[70px]"
                  src="/N.png"
                  alt="Netflix N Logo"
                />
              </div>
              <h2 className="text-black text-xl md:text-2xl font-bold text-center mb-4">Create New Account</h2>
              <input
                type="text"
                placeholder="Username"
                className="w-full p-2 md:p-3 mb-3 bg-gray-300 text-black border border-gray-300 
        rounded focus:outline-none focus:border-black placeholder:text-sm"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-2 md:p-3 mb-3 bg-gray-300 text-black border border-gray-300 
        rounded focus:outline-none focus:border-black placeholder:text-sm"
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full p-2 md:p-3 mb-3 bg-gray-300 text-black border border-gray-300 
        rounded focus:outline-none focus:border-black placeholder:text-sm"
              />

              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full p-2 md:p-3 mb-3 bg-gray-300 text-black border border-gray-300 
        rounded focus:outline-none focus:border-black placeholder:text-sm"
              />

              <button className="w-full bg-black py-2 md:py-3 text-white font-semibold rounded mb-3 hover:bg-[#161616] transition">
                Sign Up
              </button>

              <p className="text-gray-600 text-sm text-center">
                Already have an account?{" "}
                <span className="text-black font-semibold cursor-pointer hover:underline" onClick={handleSignIn}>
                  Sign in
                </span>
              </p>
            </div>
          </>
        )}
      </div>


      <section className="relative z-20 bg-black text-white px-4 md:px-[8%] py-10 md:py-16">
        <h1 className="text-xl md:text-[24px] font-medium mb-5 md:mb-6 text-left">
          Trending Now
        </h1>

        <div className="flex gap-4 md:gap-5 overflow-x-auto pb-4 scroll-smooth no-scrollbar">
          {trending.map((img, i) => (
            <div
              key={i}
              className="min-w-[140px] md:w-[220px] md:h-[320px] h-[210px] rounded-lg overflow-hidden cursor-pointer transition-transform hover:scale-105"
            >
              <img
                src={`/trending/${img}`}
                alt={img}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-black text-white px-4 md:px-[8%] py-12 md:py-16 text-center">
        <h1 className="text-xl md:text-[24px] font-medium mb-8 md:mb-10 text-left">
          More reasons to join
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {moreReasons.map((item, i) => (
            <div
              key={i}
              className="flex-1 min-w-[100%] sm:min-w-[45%] lg:min-w-[22%] bg-gradient-to-r from-[#414345] to-[#232526] rounded-xl p-6 md:p-6 text-left h-auto md:h-[270px] transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h2 className="text-xl md:text-[24px] font-bold mb-2 md:mb-3">
                {item.title}
              </h2>
              <h4 className="text-gray-300 text-sm md:text-base leading-relaxed">
                {item.text}
              </h4>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-black text-white py-12 px-4 md:px-[8%]">
        <h2 className="text-xl md:text-[24px] font-medium text-left mb-8">
          Frequently Asked Questions
        </h2>

        <div className="max-w-7xl mx-auto space-y-2">
          {faqs.map((faq, index) => (
            <details key={index} className="bg-[#222831] p-5 md:p-6 hover:bg-[#323a46] transition ease-in duration-100">
              <summary className="cursor-pointer text-lg md:text-2xl">
                {faq.question}
              </summary>
              <p className="mt-2 text-gray-300 text-sm md:text-xl">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-black text-white px-4 md:px-[8%] py-12 md:py-6 text-center">
        <p className="mb-3 md:text-lg">Ready to watch? Enter your email to create or restart your membership.</p>
        <div className="flex flex-col md:flex-row justify-center items-start gap-3">
          <input
            type="text"
            placeholder="Email Address"
            className="p-3 md:p-4 w-full md:w-1/2 bg-[#222] border border-gray-600 text-white rounded-sm focus:border-white outline-none"
          />
          <button className="md:px-8 py-3 md:py-4 bg-[#E50914] w-[50%] md:w-auto text-white text-lg md:text-xl font-semibold rounded-md hover:bg-[#F40612] transition">
            Get Started &gt;
          </button>
        </div>
      </section>

      <section className="bg-black text-white px-4 md:px-[8%] py-12 md:py-10">
        <p className="text-center md:text-left mb-6">
          Questions? Call{" "}
          <span className="underline cursor-pointer">000-800-919-1743</span>
        </p>

        <div className="grid grid-cols-3 md:grid-cols-4 gap-2 md:gap-3 text-[12px] md:text-sm mb-12">
          {["FAQ", "Investor Relations", "Privacy", "Speed Test"].map((item, i) => (
            <span key={i} className="underline cursor-pointer hover:text-gray-300">
              {item}
            </span>
          ))}

          {["Help Centre", "Account", "Media Centre", "Terms of Use"].map((item, i) => (
            <span key={i} className="underline cursor-pointer hover:text-gray-300">
              {item}
            </span>
          ))}

          {["Ways to Watch", "Jobs", "Cookie Preferences", "Contact Us"].map((item, i) => (
            <span key={i} className="underline cursor-pointer hover:text-gray-300">
              {item}
            </span>
          ))}

          {["Corporate Information", "Legal Notices", "Only on Netflix"].map((item, i) => (
            <span key={i} className="underline cursor-pointer hover:text-gray-300">
              {item}
            </span>
          ))}
        </div>

        <select className="bg-black border border-gray-500 text-white px-8 py-2 rounded mb-8">
          <option value="eng">English</option>
          <option value="tam">தமிழ்</option>
          <option value="hin">हिन्दी</option>
        </select>

        <div className="mb-8 text-gray-400 font-medium">Netflix India</div>
        <div className="text-gray-400 text-[13px] font-medium">This page is protected by Google reCAPTCHA to ensure you're not a bot. <span className="text-blue-400 underline cursor-pointer">Learn more.</span></div>
      </section>


    </>
  );
};

export default Landing;
