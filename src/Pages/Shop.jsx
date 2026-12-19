import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

const About = () => {
    return (
        <>
            <div className='bg-[#FBF7F1] font-almendra'>
                <Navbar />

                <section className="text-gray-600 body-font font-display">
                    <div className="container px-5 py-24 mx-auto">
                        <div className="flex flex-wrap -m-4">

                            <div className="w-full text-center mb-14">
                                <h2 className="text-3xl md:text-4xl font-bold text-[#6B4226] mb-4">
                                    Our Shop
                                </h2>
                                <p className="text-[#8B735F] text-base md:text-lg">
                                    Discover our carefully curated collection of home essentials
                                </p>
                                <div className="w-20 h-1 bg-[#B8875B] mx-auto mt-5 rounded-full"></div>
                            </div>

                            {/* Product 1 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Ceramic Flower Vase" className="object-cover object-center w-full h-full block rounded-3xl" src="1.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">HOME ACCESSORIES</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Ceramic Flower Vase</h2>
                                    <p className="mt-1">$29.00</p>
                                </div>
                            </div>

                            {/* Product 2 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Abstract Wall Art" className="object-cover object-center w-full h-full block rounded-3xl" src="2.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">WALL DECOR</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Abstract Wall Art</h2>
                                    <p className="mt-1">$45.00</p>
                                </div>
                            </div>

                            {/* Product 3 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Minimal Table Lamp" className="object-cover object-center w-full h-full block rounded-3xl" src="3.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">LIGHTING</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Minimal Table Lamp</h2>
                                    <p className="mt-1">$39.00</p>
                                </div>
                            </div>

                            {/* Product 4 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Luxury Cushion Set" className="object-cover object-center w-full h-full block rounded-3xl" src="4.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">SOFT FURNISHINGS</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Luxury Cushion Set</h2>
                                    <p className="mt-1">$25.00</p>
                                </div>
                            </div>

                            {/* Product 5 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Elegant Wall Mirror" className="object-cover object-center w-full h-full block rounded-3xl" src="5.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">WALL DECOR</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Elegant Wall Mirror</h2>
                                    <p className="mt-1">$59.00</p>
                                </div>
                            </div>

                            {/* Product 6 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Modern Ceramic Planter" className="object-cover object-center w-full h-full block rounded-3xl" src="6.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">PLANTERS</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Modern Ceramic Planter</h2>
                                    <p className="mt-1">$32.00</p>
                                </div>
                            </div>

                            {/* Product 7 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Classic Wall Clock" className="object-cover object-center w-full h-full block rounded-3xl" src="7.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">HOME ACCESSORIES</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Classic Wall Clock</h2>
                                    <p className="mt-1">$35.00</p>
                                </div>
                            </div>

                            {/* Product 8 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Wooden Serving Tray" className="object-cover object-center w-full h-full block rounded-3xl" src="8.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">TABLE DECOR</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Wooden Serving Tray</h2>
                                    <p className="mt-1">$28.00</p>
                                </div>
                            </div>

                            {/* Product 9 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Decorative Ceramic Bowl" className="object-cover object-center w-full h-full block rounded-3xl" src="9.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">TABLE DECOR</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Decorative Ceramic Bowl</h2>
                                    <p className="mt-1">$24.00</p>
                                </div>
                            </div>

                            {/* Product 10 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Bohemian Macrame Wall Hanging" className="object-cover object-center w-full h-full block rounded-3xl" src="10.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">WALL DECOR</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Macrame Wall Hanging</h2>
                                    <p className="mt-1">$42.00</p>
                                </div>
                            </div>

                            {/* Product 11 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Luxury Scented Candle" className="object-cover object-center w-full h-full block rounded-3xl" src="11.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">HOME FRAGRANCE</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Luxury Scented Candle</h2>
                                    <p className="mt-1">$19.00</p>
                                </div>
                            </div>

                            {/* Product 12 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Woven Storage Basket" className="object-cover object-center w-full h-full block rounded-3xl" src="12.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">HOME ORGANIZATION</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Woven Storage Basket</h2>
                                    <p className="mt-1">$34.00</p>
                                </div>
                            </div>

                            {/* Product 13 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Marble Decorative Coasters" className="object-cover object-center w-full h-full block rounded-3xl" src="13.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">TABLE DECOR</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Marble Decorative Coasters</h2>
                                    <p className="mt-1">$22.00</p>
                                </div>
                            </div>

                            {/* Product 14 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Rattan Decorative Wall Shelf" className="object-cover object-center w-full h-full block rounded-3xl" src="14.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">WALL DECOR</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Rattan Wall Shelf</h2>
                                    <p className="mt-1">$49.00</p>
                                </div>
                            </div>

                            {/* Product 15 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Decorative Wooden Sculpture" className="object-cover object-center w-full h-full block rounded-3xl" src="15.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">TABLE DECOR</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Wooden Sculpture</h2>
                                    <p className="mt-1">$38.00</p>
                                </div>
                            </div>

                            {/* Product 16 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Luxury Velvet Throw Blanket" className="object-cover object-center w-full h-full block rounded-3xl" src="16.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">SOFT FURNISHINGS</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Velvet Throw Blanket</h2>
                                    <p className="mt-1">$46.00</p>
                                </div>
                            </div>

                            {/* Product 17 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Modern Glass Flower Pot" className="object-cover object-center w-full h-full block rounded-3xl" src="17.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">PLANTERS</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Glass Flower Pot</h2>
                                    <p className="mt-1">$27.00</p>
                                </div>
                            </div>

                            {/* Product 18 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Minimalist Ceramic Table Clock" className="object-cover object-center w-full h-full block rounded-3xl" src="18.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">HOME ACCESSORIES</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Ceramic Table Clock</h2>
                                    <p className="mt-1">$36.00</p>
                                </div>
                            </div>

                            {/* Product 19 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Decorative Gold Candle Holder" className="object-cover object-center w-full h-full block rounded-3xl" src="19.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">CANDLE ACCESSORIES</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Gold Candle Holder</h2>
                                    <p className="mt-1">$31.00</p>
                                </div>
                            </div>

                            {/* Product 20 */}
                            <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                                <a className="block relative h-48 rounded overflow-hidden">
                                    <img alt="Bohemian Jute Area Rug" className="object-cover object-center w-full h-full block rounded-3xl" src="20.png" />
                                </a>
                                <div className="mt-4">
                                    <h3 className="text-gray-500 text-xs tracking-widest mb-1">FLOOR DECOR</h3>
                                    <h2 className="text-gray-900 text-lg font-medium">Bohemian Jute Rug</h2>
                                    <p className="mt-1">$65.00</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <Footer />
            </div>
        </>
    )
}

export default About
