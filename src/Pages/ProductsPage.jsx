import React, { useEffect,useState } from "react";
import Logo from "../assets/Logo.png";



function ProductsPage() {
      const [scrolled, setScrolled] = useState(false);
    
    useEffect(() => {
        const isScrolled = () => {
          setScrolled(window.scrollY > 100);
        };
        window.addEventListener("scroll", isScrolled);
      }, []);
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
  return (
    <div>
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
              className="after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-[#6d3f0e] after:w-0 after:transition-all after:duration-300 group-hover:after:w-full group-hover:text-[#6d3f0e] font-semibold text-lg navbar_navs"
            >
              HOME
            </a>
          </li>
          <li className="relative group">
            <a
              className=" decoration-0 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-[#6d3f0e] after:w-0 after:transition-all after:duration-300 group-hover:after:w-full group-hover:text-[#6d3f0e] font-semibold text-lg navbar_navs"
            >
              PRODUCTS
            </a>
          </li>
          <li className="relative group">
            <a
              target="_blank"
              rel="noopener noreferrer"
              className=" decoration-0 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-[#6d3f0e] after:w-0 after:transition-all after:duration-300 group-hover:after:w-full group-hover:text-[#6d3f0e] font-semibold text-lg navbar_navs uppercase"
            >
              Videos
            </a>
          </li>

          <li className="relative group">
            <a
              className="after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-[#6d3f0e] after:w-0 after:transition-all after:duration-300 group-hover:after:w-full group-hover:text-[#6d3f0e] font-semibold text-lg navbar_navs"
            >
              CONTACT US
            </a>
          </li>
        </ul>
      </div>
      {/* cards */}
      <div className="w-[600px] h-[100px] mx-auto mt-10">
        <div className="mt-[100px] inline-block w-full">
          <h1 className="text-3xl font-bold text-[#6d3f0e] text-center  edu-nsw-act-cursive  leading-relaxed">
            "Where Every Fragrance Tells a Story...."
          </h1>
        </div>
      </div>
      <div
        className="w-[100%] mt-[50px] mx-auto  h-svh flex justify-center py-4 items-center gap-4 flex-wrap products"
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
    </div>
  );
}

export default ProductsPage;
