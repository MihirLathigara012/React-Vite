import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

const About = () => {
    return (
        <>
            <div className='bg-[#FBF7F1] font-display'>
                <Navbar />

                <section className="text-gray-600 body-font">
                    <div className="container px-5 py-24 mx-auto">
                        <div className="flex flex-wrap items-center">
                            <div className="lg:w-1/2 w-full lg:pr-16 mb-10 lg:mb-0">
                                <h1 className="text-3xl md:text-4xl font-bold text-[#6B4226] mb-6">
                                    About Us
                                </h1>
                                <p className="text-[#756354] text-lg leading-8 mb-5">
                                    Home Decor started with a simple idea. We wanted to help people
                                    make their homes warm, comfortable, and personal.
                                </p>
                                <p className="text-[#756354] leading-8">
                                    We choose useful and beautiful pieces for everyday homes.
                                    Our collection includes furniture, wall decor, accessories,
                                    and small details that make a room feel complete.
                                </p>
                            </div>
                            <div className="lg:w-1/2 w-full">
                                <img
                                    alt="Beautiful home interior"
                                    className="w-full h-96 object-cover object-center rounded-3xl"
                                    src="Hero.png"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-[#FFFDF9] text-gray-600 body-font">
                    <div className="container px-5 py-20 mx-auto">
                        <div className="text-center mb-14">
                            <h2 className="text-3xl font-bold text-[#6B4226] mb-4">
                                Why Choose Us
                            </h2>
                            <div className="w-20 h-1 bg-[#B8875B] mx-auto mt-5 rounded-full"></div>
                        </div>

                        <div className="flex flex-wrap -m-4">
                            <div className="lg:w-1/3 md:w-1/2 p-4 w-full">
                                <div className="h-full bg-[#F8F1E9] p-8 rounded-3xl">
                                    <h3 className="text-xl font-medium text-[#6B4226] mb-4">
                                        Thoughtful Products
                                    </h3>
                                    <p className="text-[#756354] leading-7">
                                        We select pieces that are useful, attractive, and easy to
                                        use in your everyday home.
                                    </p>
                                </div>
                            </div>

                            <div className="lg:w-1/3 md:w-1/2 p-4 w-full">
                                <div className="h-full bg-[#F8F1E9] p-8 rounded-3xl">
                                    <h3 className="text-xl font-medium text-[#6B4226] mb-4">
                                        Good Quality
                                    </h3>
                                    <p className="text-[#756354] leading-7">
                                        Our products are chosen for their finish, comfort, and
                                        long-lasting quality.
                                    </p>
                                </div>
                            </div>

                            <div className="lg:w-1/3 md:w-1/2 p-4 w-full">
                                <div className="h-full bg-[#F8F1E9] p-8 rounded-3xl">
                                    <h3 className="text-xl font-medium text-[#6B4226] mb-4">
                                        Friendly Service
                                    </h3>
                                    <p className="text-[#756354] leading-7">
                                        We are always happy to help you find products that suit
                                        your room and your style.
                                    </p>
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
