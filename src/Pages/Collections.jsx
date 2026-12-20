import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

const Collections = () => {
    return (
        <>
            <div className='bg-[#FBF7F1] font-display'>
                <Navbar />

                <section className="text-gray-600 body-font">
                    <div className="container px-5 py-24 mx-auto">
                        <div className="text-center mb-14">
                            <h1 className="text-3xl md:text-4xl font-bold text-[#6B4226] mb-4">
                                Our Collections
                            </h1>
                            <p className="text-[#8B735F] text-base md:text-lg">
                                Beautiful pieces for every part of your home
                            </p>
                            <div className="w-20 h-1 bg-[#B8875B] mx-auto mt-5 rounded-full"></div>
                        </div>

                        <div className="flex flex-wrap -m-4">
                            <div className="lg:w-1/3 sm:w-1/2 p-4 w-full">
                                <div className="bg-[#FFFDF9] border border-[#E9DCCF] rounded-3xl p-5">
                                    <img
                                        alt="Living room collection"
                                        className="w-full h-64 object-cover object-center rounded-2xl mb-5"
                                        src="C1.png"
                                    />
                                    <h2 className="text-xl font-medium text-[#6B4226] mb-2">
                                        Living Room
                                    </h2>
                                    <p className="text-[#756354]">
                                        Comfortable furniture and decor for a warm living room.
                                    </p>
                                </div>
                            </div>

                            <div className="lg:w-1/3 sm:w-1/2 p-4 w-full">
                                <div className="bg-[#FFFDF9] border border-[#E9DCCF] rounded-3xl p-5">
                                    <img
                                        alt="Dining room collection"
                                        className="w-full h-64 object-cover object-center rounded-2xl mb-5"
                                        src="C2.png"
                                    />
                                    <h2 className="text-xl font-medium text-[#6B4226] mb-2">
                                        Dining Space
                                    </h2>
                                    <p className="text-[#756354]">
                                        Simple and elegant pieces for meals with family and friends.
                                    </p>
                                </div>
                            </div>

                            <div className="lg:w-1/3 sm:w-1/2 p-4 w-full">
                                <div className="bg-[#FFFDF9] border border-[#E9DCCF] rounded-3xl p-5">
                                    <img
                                        alt="Bedroom collection"
                                        className="w-full h-64 object-cover object-center rounded-2xl mb-5"
                                        src="C3.png"
                                    />
                                    <h2 className="text-xl font-medium text-[#6B4226] mb-2">
                                        Bedroom
                                    </h2>
                                    <p className="text-[#756354]">
                                        Soft colors and calming decor for a peaceful bedroom.
                                    </p>
                                </div>
                            </div>

                            <div className="lg:w-1/3 sm:w-1/2 p-4 w-full">
                                <div className="bg-[#FFFDF9] border border-[#E9DCCF] rounded-3xl p-5">
                                    <img
                                        alt="Wall decor collection"
                                        className="w-full h-64 object-cover object-center rounded-2xl mb-5"
                                        src="C4.png"
                                    />
                                    <h2 className="text-xl font-medium text-[#6B4226] mb-2">
                                        Wall Decor
                                    </h2>
                                    <p className="text-[#756354]">
                                        Art, mirrors, and accents to make your walls look beautiful.
                                    </p>
                                </div>
                            </div>

                            <div className="lg:w-1/3 sm:w-1/2 p-4 w-full">
                                <div className="bg-[#FFFDF9] border border-[#E9DCCF] rounded-3xl p-5">
                                    <img
                                        alt="Home accessories collection"
                                        className="w-full h-64 object-cover object-center rounded-2xl mb-5"
                                        src="C5.png"
                                    />
                                    <h2 className="text-xl font-medium text-[#6B4226] mb-2">
                                        Home Accessories
                                    </h2>
                                    <p className="text-[#756354]">
                                        Small details that add character to every corner of your home.
                                    </p>
                                </div>
                            </div>

                            <div className="lg:w-1/3 sm:w-1/2 p-4 w-full">
                                <div className="bg-[#FFFDF9] border border-[#E9DCCF] rounded-3xl p-5">
                                    <img
                                        alt="Indoor plants collection"
                                        className="w-full h-64 object-cover object-center rounded-2xl mb-5"
                                        src="C6.png"
                                    />
                                    <h2 className="text-xl font-medium text-[#6B4226] mb-2">
                                        Indoor Nature
                                    </h2>
                                    <p className="text-[#756354]">
                                        Planters and natural pieces to bring fresh life into your home.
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

export default Collections
