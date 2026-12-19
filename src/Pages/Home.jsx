import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

const Home = () => {
  return (
    <>
    <Navbar />
          <div className='bg-[#FBF7F1]'>
        

        {/* Hero */}


        <section className="text-gray-600 body-font">
          <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
            <div className="lg:grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">

              <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium font-display text-[#6B4226] [-webkit-text-stroke:1px_#6B4226]">
                Make Your Home
                <br className="hidden lg:inline-block" />  A Beautiful Story
              </h1>

              <p className="mb-8 leading-relaxed font-display text-lg text-[#6B4226]">
                Transform your living space into something extraordinary with our
                thoughtfully curated home decor collection. Discover elegant furniture,
                timeless accessories, and beautiful designs that make every corner
                feel special.
              </p>

              <div className="flex justify-center">
                <button className="inline-flex font-display text-white bg-[#6B4226] border-0 py-2 px-6 focus:outline-none hover:bg-[#6B4226] hover:opacity-90 rounded text-lg">
                  Shop Now
                </button>

                <button className="ml-4 inline-flex font-display text-[#6B4226] bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg">
                  Explore More
                </button>
              </div>
            </div>

            <div className="lg:max-w-xl lg:w-full md:w-1/2 w-5/6">
              <img
                className="object-cover object-center rounded-3xl"
                alt="Elegant modern home interior decor"
                src="Hero.png"
              />
            </div>
          </div>
        </section>


        {/* Products */}

        <section className="bg-[#FFFDF9] text-[#4A3428] body-font py-20">
          <div className="container px-5 mx-auto">
            <div className="flex flex-wrap -m-4">

              <div className="w-full text-center mb-14">
                <h2 className="text-3xl md:text-4xl font-bold font-display text-[#6B4226] mb-4">
                  Glimpse of Our Products
                </h2>
                <p className="text-[#8B735F] text-base md:text-lg font-sans">
                  Discover our carefully curated collection of home essentials
                </p>
                <div className="w-20 h-1 bg-[#B8875B] mx-auto mt-5 rounded-full"></div>
              </div>

              <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                <a className="block relative aspect-video rounded overflow-hidden">
                  <img alt="Decorative vase" className="object-cover object-center w-full h-full block rounded-3xl" src="1.png" />
                </a>
                <div className="mt-4">
                  <h3 className="text-gray-500 text-xs tracking-widest font-display mb-1">HOME ACCESSORIES</h3>
                  <h2 className="text-gray-900 text-lg font-medium font-display">Ceramic Flower Vase</h2>
                  <p className="mt-1 font-display">$29.00</p>
                </div>
              </div>

              <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                <a className="block relative aspect-video rounded overflow-hidden">
                  <img alt="Modern wall art" className="object-cover object-center w-full h-full block rounded-3xl" src="2.png" />
                </a>
                <div className="mt-4">
                  <h3 className="text-gray-500 text-xs tracking-widest font-display mb-1">WALL DECOR</h3>
                  <h2 className="text-gray-900 text-lg font-medium font-display">Abstract Wall Art</h2>
                  <p className="mt-1 font-display">$45.00</p>
                </div>
              </div>

              <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                <a className="block relative aspect-video rounded overflow-hidden">
                  <img alt="Decorative table lamp" className="object-cover object-center w-full h-full block rounded-3xl" src="3.png" />
                </a>
                <div className="mt-4">
                  <h3 className="text-gray-500 text-xs tracking-widest font-display mb-1">LIGHTING</h3>
                  <h2 className="text-gray-900 text-lg font-medium font-display">Minimal Table Lamp</h2>
                  <p className="mt-1 font-display">$39.00</p>
                </div>
              </div>

              <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                <a className="block relative aspect-video rounded overflow-hidden">
                  <img alt="Decorative cushion" className="object-cover object-center w-full h-full block rounded-3xl" src="4.png" />
                </a>
                <div className="mt-4">
                  <h3 className="text-gray-500 text-xs tracking-widest font-display mb-1">SOFT FURNISHINGS</h3>
                  <h2 className="text-gray-900 text-lg font-medium font-display">Luxury Cushion Set</h2>
                  <p className="mt-1 font-display">$25.00</p>
                </div>
              </div>

              <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                <a className="block relative aspect-video rounded overflow-hidden">
                  <img alt="Decorative mirror" className="object-cover object-center w-full h-full block rounded-3xl" src="5.png" />
                </a>
                <div className="mt-4">
                  <h3 className="text-gray-500 text-xs tracking-widest font-display mb-1">WALL DECOR</h3>
                  <h2 className="text-gray-900 text-lg font-medium font-display">Elegant Wall Mirror</h2>
                  <p className="mt-1 font-display">$59.00</p>
                </div>
              </div>

              <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                <a className="block relative aspect-video rounded overflow-hidden">
                  <img alt="Indoor planter" className="object-cover object-center w-full h-full block rounded-3xl" src="6.png" />
                </a>
                <div className="mt-4">
                  <h3 className="text-gray-500 text-xs tracking-widest font-display mb-1">PLANTERS</h3>
                  <h2 className="text-gray-900 text-lg font-medium font-display">Modern Ceramic Planter</h2>
                  <p className="mt-1 font-display">$32.00</p>
                </div>
              </div>

              <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                <a className="block relative aspect-video rounded overflow-hidden">
                  <img alt="Decorative wall clock" className="object-cover object-center w-full h-full block rounded-3xl" src="7.png" />
                </a>
                <div className="mt-4">
                  <h3 className="text-gray-500 text-xs tracking-widest font-display mb-1">HOME ACCESSORIES</h3>
                  <h2 className="text-gray-900 text-lg font-medium font-display">Classic Wall Clock</h2>
                  <p className="mt-1 font-display">$35.00</p>
                </div>
              </div>

              <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                <a className="block relative aspect-video rounded overflow-hidden">
                  <img alt="Decorative wooden tray" className="object-cover object-center w-full h-full block rounded-3xl" src="8.png" />
                </a>
                <div className="mt-4">
                  <h3 className="text-gray-500 text-xs tracking-widest font-display mb-1">TABLE DECOR</h3>
                  <h2 className="text-gray-900 text-lg font-medium font-display">Wooden Serving Tray</h2>
                  <p className="mt-1 font-display">$28.00</p>
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* Reviews */}

        <section className="bg-[#FFFDF9] text-[#4A3428] body-font py-20">
          <div className="container px-5 mx-auto">

            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold font-display text-[#6B4226] mb-4">
                Customer Reviews
              </h2>
              <p className="text-[#8B735F] text-base md:text-lg font-sans">
                What our customers say about us
              </p>
              <div className="w-20 h-1 bg-[#B8875B] mx-auto mt-5 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

              <div className="h-full bg-[#F8F1E9] border border-[#E9DCCF] p-8 rounded-2xl shadow-sm hover:shadow-lg transition duration-300">

                <div className="flex justify-center text-[#C58B36] text-xl mb-5">
                  ★★★★★
                </div>

                <h3 className="text-xl font-semibold font-display text-[#6B4226] mb-4">
                  Amazing Experience!
                </h3>

                <p className="text-[#756354] font-sans leading-7 mb-7">
                  The quality and service were excellent. Everything was
                  beautifully presented, and I truly enjoyed my experience.
                  Highly recommended!
                </p>

                <div className="border-t border-[#E3D2C2] pt-5">
                  <h4 className="font-semibold text-[#6B4226] font-display">
                    Rahul Sharma
                  </h4>
                  <p className="text-sm text-[#9A806C] mt-1">
                    Verified Customer
                  </p>
                </div>
              </div>

              <div className="h-full bg-[#F8F1E9] border border-[#E9DCCF] p-8 rounded-2xl shadow-sm hover:shadow-lg transition duration-300">

                <div className="flex justify-center text-[#C58B36] text-xl mb-5">
                  ★★★★★
                </div>

                <h3 className="text-xl font-semibold font-display text-[#6B4226] mb-4">
                  Loved Every Detail!
                </h3>

                <p className="text-[#756354] font-sans leading-7 mb-7">
                  A wonderful experience from start to finish. The attention
                  to detail and overall quality made everything special.
                  I would definitely visit again!
                </p>

                <div className="border-t border-[#E3D2C2] pt-5">
                  <h4 className="font-semibold text-[#6B4226] font-display">
                    Priya Patel
                  </h4>
                  <p className="text-sm text-[#9A806C] mt-1">
                    Verified Customer
                  </p>
                </div>
              </div>

              <div className="h-full bg-[#F8F1E9] border border-[#E9DCCF] p-8 rounded-2xl shadow-sm hover:shadow-lg transition duration-300">

                <div className="flex justify-center text-[#C58B36] text-xl mb-5">
                  ★★★★★
                </div>

                <h3 className="text-xl font-semibold font-display text-[#6B4226] mb-4">
                  Highly Recommended!
                </h3>

                <p className="text-[#756354] font-sans leading-7 mb-7">
                  Great quality, friendly service, and a lovely atmosphere.
                  Everything exceeded my expectations. Definitely worth
                  recommending to others.
                </p>

                <div className="border-t border-[#E3D2C2] pt-5">
                  <h4 className="font-semibold text-[#6B4226] font-display">
                    Amit Desai
                  </h4>
                  <p className="text-sm text-[#9A806C] mt-1">
                    Verified Customer
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

      </div>

      <Footer />
    </>
  )
}

export default Home