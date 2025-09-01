import React, { useEffect, useState } from "react";
import Agarbatti_Banner from "../assets/Agarbatti_Banner.png";
import Logo from "../assets/Logo.png";
import { ShoppingCart, CircleUserRound, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate= useNavigate()
  const footerBrands = [
    {
      img: "/Brnd1.jpg",
    },
    {
      img: "/Brnd2.jpg",
    },
    {
      img: "/Brnd3.jpg",
    },
    {
      img: "/Brnd4.jpg",
    },
    {
      img: "/Brnd5.jpg",
    },
    {
      img: "/Brnd6.jpg",
    },
    {
      img: "/Brnd7.jpg",
    },
    {
      img: "/logo3.jpg",
    },
  ];
  const products = [
    {
      id: 1,
      name: "Sandalwood Serenity",
      description:
        "Premium sandalwood incense sticks for deep meditation and spiritual practices.",
      price: "$24.99",
      image: "https://www.indianagarbatti.com/admin/uploaded_image/sp.png",
      category: "Premium",
      features: ["Long-lasting", "Natural ingredients", "Handcrafted"],
    },
    {
      id: 2,
      name: "Jasmine Dreams",
      description:
        "Delicate jasmine fragrance perfect for evening relaxation and stress relief.",
      price: "$19.99",
      image: "https://www.indianagarbatti.com/admin/uploaded_image/kf.png",
      category: "Floral",
      features: ["Calming", "Evening use", "Stress relief"],
    },
    {
      id: 3,
      name: "Cedar & Sage",
      description:
        "Earthy blend of cedar and sage for grounding and purification rituals.",
      price: "$22.99",
      image: "https://www.indianagarbatti.com/admin/uploaded_image/sf.png",
      category: "Earthy",
      features: ["Purifying", "Grounding", "Natural blend"],
    },
    {
      id: 4,
      name: "Rose Petals",
      description:
        "Romantic rose-scented incense sticks for love rituals and heart chakra work.",
      price: "$26.99",
      image: "https://www.indianagarbatti.com/admin/uploaded_image/am.png",

      category: "Romantic",
      features: ["Heart chakra", "Love rituals", "Premium quality"],
    },
    {
      id: 5,
      name: "Lotus Bloom",
      description:
        "Sacred lotus fragrance for spiritual awakening and enlightenment practices.",
      price: "$28.99",
      image: "https://www.indianagarbatti.com/admin/uploaded_image/ss.png",

      category: "Sacred",
      features: ["Spiritual", "Awakening", "Sacred lotus"],
    },
    {
      id: 6,
      name: "Harmony Blend",
      description:
        "Carefully balanced mix of traditional herbs for overall well-being and peace.",
      price: "$23.99",
      image: "https://www.indianagarbatti.com/admin/uploaded_image/jbo.png",
      category: "Blend",
      features: ["Balanced", "Well-being", "Traditional"],
    },
    {
      id: 5,
      name: "Lotus Bloom",
      description:
        "Sacred lotus fragrance for spiritual awakening and enlightenment practices.",
      price: "$28.99",
      image: "https://www.indianagarbatti.com/admin/uploaded_image/sf.png",
      category: "Sacred",
      features: ["Spiritual", "Awakening", "Sacred lotus"],
    },
    {
      id: 6,
      name: "Harmony Blend",
      description:
        "Carefully balanced mix of traditional herbs for overall well-being and peace.",
      price: "$23.99",
      image: "https://www.indianagarbatti.com/admin/uploaded_image/ss.png",
      category: "Blend",
      features: ["Balanced", "Well-being", "Traditional"],
    },
  ];
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const isScrolled = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", isScrolled);
  }, []);

  return (
    <div className="bg-[rgba(230,222,216,255)]">
      {/*--------------------- BANNER SECTION --------------------------- */}
      <div
        className="h-[100vh] w-fullflex bg-center bg-fixed z-[-50] "
        style={{
          backgroundImage: `url(${Agarbatti_Banner})`,
          backgroundSize: "cover",
        }}
      >
        <div
          className={`h-[80px] w-full flex justify-between items-center fixed top-0 z-50 transition-all ${
            scrolled ? "shadow-2xl bg-[#E6Ded8] text-black" : "bg-transparent"
          }`}
        >
          <div className="h-[100%] w-[15%] flex justify-center items-center p-4 mt-4">
            <img src={Logo} />
            {/* <h1 className="font-bold text-2xl">Aggarbatti</h1> */}
          </div>
          <ul className="h-full w-[50%]  flex justify-around items-center px-10 font-bold text-lg">
            <li className="relative group">
              <a
                href="#home"
                className="after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-[#6d3f0e] after:w-0 after:transition-all after:duration-300 group-hover:after:w-full group-hover:text-[#6d3f0e] font-semibold text-lg navbar_navs"
              >
                HOME
              </a>
            </li>
            <li className="relative group">
              <a
                href="#products"
                className=" decoration-0 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-[#6d3f0e] after:w-0 after:transition-all after:duration-300 group-hover:after:w-full group-hover:text-[#6d3f0e] font-semibold text-lg navbar_navs"
              >
                PRODUCTS
              </a>
            </li>
            <li className="relative group">
              <a
                href="https://www.youtube.com/@thakralgroupnagpur813"
                target="_blank"
                rel="noopener noreferrer"
                className=" decoration-0 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-[#6d3f0e] after:w-0 after:transition-all after:duration-300 group-hover:after:w-full group-hover:text-[#6d3f0e] font-semibold text-lg navbar_navs uppercase"
              >
                Videos
              </a>
            </li>

            <li className="relative group">
              <a
                href="#footer"
                className="after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-[#6d3f0e] after:w-0 after:transition-all after:duration-300 group-hover:after:w-full group-hover:text-[#6d3f0e] font-semibold text-lg navbar_navs"
              >
                CONTACT US
              </a>
            </li>
          </ul>
        </div>
        <div className="h-svh w-[50%] flex justify-center items-center">
          <div className="space-y-8 animate-fade-in px-4">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-serif font-bold text-sage-900 leading-tight">
                Transform Your <span className="text-[#f9411d]">Space</span>{" "}
                with
                <span className="text-[#f9411d]"> Sacred Aromas</span>
              </h1>
              <p className="text-xl text-sage-700 leading-relaxed">
                Discover our premium collection of handcrafted joss sticks and
                incense. Each stick is carefully made to enhance your
                meditation, prayer, and daily rituals.
              </p>
              <div className="w-full flex justify-start items-center gap-4">
                <button className="p-2 border-1 border-[#f9411d] rounded-4xl bg-[#f9411d] font-semibold text-white cursor-pointer transition-all hover:bg-red-500" onClick={()=>navigate('/products')}>
                  Explore Products
                </button>
                <button className="p-2 border-1 border-black bg-transparent rounded-4xl font-semibold text-gray-800 cursor-pointer">
                  Watch Videos
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Main Section */}
      <div className="w-[600px] h-[100px] mx-auto mt-10">
        <div className="relative inline-block w-full">
          <h1 className="text-3xl font-bold text-[#6d3f0e] text-center  edu-nsw-act-cursive  leading-relaxed">
            "Where Every Fragrance Tells a Story...."
          </h1>
        </div>
      </div>
      <div
        className="w-[100%] mx-auto  h-svh flex justify-center py-4 items-center gap-4 flex-wrap products"
        id="products"
      >
        {products.map((ele) => (
          <div className="w-[20%] h-[40%] rounded-[50%] relative">
            <img
              src={ele.image}
              className=" w-full h-full rounded-2xl rounded-b-none"
            />
            <div className="w-full h-[50px] bg-gradient-to-b from-[rgba(0,0,0,0.3)] to-[rgba(30,30,30,0.9)] absolute rounded-b-2xl bottom-[-10px] transition-all duration-500 hover:h-[130px]">
              <h1 className="text-xl font-serif font-semibold text-center text-white transition-all duration-500">
                {ele.name}
              </h1>
            </div>
          </div>
        ))}
      </div>
      <div className="h-[150px] w-full  text-center mt-40  space-y-3">
        <h2 className=" text-3xl font-bold text-[#f9411d] ">
          "We’re Just a Message Away – Send Your Inquiry Now"
        </h2>
        <p className="text-2xl font-bold text-[#6d3f0e] edu-nsw-act-cursive leading-relaxed">
          "Your Fragrance Journey Starts with a Click"
        </p>
      </div>

      {/*------- Form Component------- */}
      <div className="w-full mx-auto flex justify-center">
        <div className="w-[85%] h-auto flex">
          <div className="w-[50%] h-full border-2 border-gray-500 border-r-0 text-black rounded-l-4xl flex justify-center items-center">
            <div className="w-[50%] h-[250px]  hidden gap-8 flex-col justify-between">
              <div className="flex gap-3 flex-col">
                <p className="text-3xl font-bold font-sans text-center">
                  Customer
                </p>
                <p className=" text-[18px] font-semibold ">
                  Join as our valued Customer
                </p>
              </div>
              <div className="flex items-center gap-3 flex-col">
                <div className="p-2 rounded-full border-1">
                  <User size={60} className="text-amber-50 w-full" />
                </div>
                <p className="text-xl font-semibold text-center">
                  Hover to register
                </p>
              </div>
            </div>
            {/* ----Form inputs----- */}
            <div className="w-[80%] flex flex-col justify-center gap-5 items-center ">
              <div className="w-full flex-col gap-3  flex ">
                <p className="text-4xl font-bold font-sans text-center">
                  Customer
                </p>
                <p className=" text-[15px] font-semibold text-center ">
                  Join as our Valued Customer
                </p>
              </div>
              <form className="w-full px-5 py-2 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="Full Name" className="font-semibold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="border-1 w-full rounded-md px-3 py-2 outline-0 font-sans"
                    placeholder="Enter Your Full Name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="Full Name" className="font-semibold">
                    Email Address
                  </label>
                  <input
                    type="text"
                    className="border-1 w-full rounded-md px-3 py-2 outline-0 font-sans"
                    placeholder="Enter Your Email"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="Full Name" className="font-semibold">
                    Mobile Number
                  </label>
                  <input
                    type="text"
                    className="border-1 w-full rounded-md px-3 py-2 outline-0 font-sans"
                    placeholder="Enter Mobile Number"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="Full Name" className="font-semibold">
                    Pin Code
                  </label>
                  <input
                    type="text"
                    className="border-1 w-full rounded-md px-3 py-2 outline-0 font-sans"
                    placeholder="Enter City Pin Code"
                  />
                </div>
                <button className="w-full bg-black text-white py-2 rounded-md cursor-pointer">
                  Register as Customer
                </button>
              </form>
            </div>
          </div>
          <div className="w-[50%] py-3 h-full m-auto border-2 border-gray-500  rounded-r-4xl flex justify-center items-center">
            <div className="w-full h-[250px] gap-8 hidden flex-col justify-between ">
              <div className="flex gap-3 flex-col">
                <p className="text-3xl  font-bold font-sans text-center">
                  Employee
                </p>
                <p className=" text-[18px]  text-center font-semibold ">
                  Join our amazing team
                </p>
              </div>
              <div className="flex items-center gap-3 flex-col">
                <div className="p-2 rounded-full border-1">
                  <User size={60} className="text-black-50 w-full" />
                </div>
                <p className="text-xl font-semibold text-center">
                  Hover to register
                </p>
              </div>
            </div>
            {/*---- employee register form---- */}
            <div className="w-[80%] flex flex-col justify-center gap-5 items-center ">
              <div className="w-full flex-col gap-3  flex ">
                <p className="text-4xl font-bold font-sans text-center">
                  Employee
                </p>
                <p className=" text-[15px] font-semibold text-center ">
                  Join our amazing team
                </p>
              </div>
              <form className="w-full px-5 py-2 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="Full Name" className="font-semibold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="border-1 w-full rounded-md px-3 py-2 outline-0 font-sans"
                    placeholder="Enter Your Full Name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="Full Name" className="font-semibold">
                    Email Address
                  </label>
                  <input
                    type="text"
                    className="border-1 w-full rounded-md px-3 py-2 outline-0 font-sans"
                    placeholder="Enter Your Email"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="Full Name" className="font-semibold">
                    Mobile Number
                  </label>
                  <input
                    type="text"
                    className="border-1 w-full rounded-md px-3 py-2 outline-0 font-sans"
                    placeholder="Enter Mobile Number"
                  />
                </div>
                <div className="w-full flex gap-5">
                  <div className="flex flex-col gap-2 w-1/2">
                    <label htmlFor="Full Name" className="font-semibold">
                      Pin Code
                    </label>
                    <input
                      type="tel"
                      maxLength={6}
                      minLength={6}
                      className="border-1 w-full rounded-md px-3 py-2 outline-0 font-sans"
                      placeholder="Enter City Pin Code"
                    />
                  </div>
                  <div className="flex flex-col gap-2 w-1/2">
                    <label htmlFor="Area of intrest" className="font-semibold">
                      Area of Interest
                    </label>
                    <select className="border-1 w-full rounded-md px-3 py-2 outline-0 font-sans">
                      <option value="null" className="bg-transparent">
                        Select
                      </option>
                      <option value="null" className="bg-transparent">
                        option1
                      </option>
                      <option value="null" className="bg-transparent">
                        option2
                      </option>
                      <option value="null" className="bg-transparent">
                        option3
                      </option>
                      <option value="null" className="bg-transparent">
                        option4
                      </option>
                    </select>
                  </div>
                </div>
                <button className="w-full bg-black text-white py-2 rounded-md cursor-pointer">
                  Register as Employee
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* footer */}
      <footer className="w-full h-[50vh] mt-8 bg-gray-800 text-white py-10 px-6 md:px-20 grid grid-cols-1 md:grid-cols-4 gap-8" id="footer">
        {/* Logo Section */}
        <div className="flex flex-col items-start gap-y-2.5">
          <img src={Logo} alt="Logo" className="w-50 mb-4" />
          <p className="text-sm text-gray-300">Our Mission - Consumer's Satisfication</p>
          <p className="text-sm text-gray-300 ">
             Our Vision - Fragrance of India
          </p>
        </div>

        {/* Map Section */}
        <div className="h-40 md:h-full">
          {/* <iframe
      src="https://maps.app.goo.gl/iaQv568vep4aaqLx7" // Replace with your map link
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="rounded-xl shadow-lg"
    ></iframe> */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29775.538892667046!2d78.95913720130922!3d21.114863983090995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c00be8c2163d%3A0xb28faeca80561826!2sShree%20Sawaram%20Agarbatti%20Bhandar%20(%20Safari%20Big%20)!5e0!3m2!1sen!2sin!4v1752497862054!5m2!1sen!2sin"
            width="300"
            height="200"
            style={{ border: 0 }}
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Brands Section */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Our Brands</h3>
          <div className="space-y-2 text-sm text-gray-300 flex flex-wrap gap-4">
            {footerBrands.map((ele, index) => (
              <img src={ele.img} key={index} className="w-15 h-15 rounded-xs" />
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="text-sm text-gray-300 mb-2">
            📍 Shree Sawaram Agarbatti Bhandar, W-43(B), MIDC, Hingna Road,
            Nagpur 440016, Maharashtra, India.
          </p>
          <p className="text-sm text-gray-300 mb-2">📞 +91-9960237317</p>
          <p className="text-sm text-gray-300 mb-2">
            ✉️ Email : care@safaribig.com
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
