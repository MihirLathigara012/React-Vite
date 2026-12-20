import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

const Contact = () => {
    return (
        <>
            <div className='bg-[#FBF7F1] font-display'>
                <Navbar />

                <section className="text-gray-600 body-font">
                    <div className="container px-5 py-24 mx-auto">
                        <div className="text-center mb-14">
                            <h1 className="text-3xl md:text-4xl font-bold text-[#6B4226] mb-4">
                                Contact Us
                            </h1>
                            <p className="text-[#8B735F] text-base md:text-lg">
                                Have a question? Send us a message and we will get back to you.
                            </p>
                            <div className="w-20 h-1 bg-[#B8875B] mx-auto mt-5 rounded-full"></div>
                        </div>

                        <div className="flex flex-wrap -mx-4">
                            <div className="lg:w-2/3 md:w-1/2 w-full px-4 mb-10 md:mb-0">
                                <div className="bg-[#FFFDF9] border border-[#E9DCCF] p-8 rounded-3xl">
                                    <form>
                                        <div className="flex flex-wrap -mx-3">
                                            <div className="w-full md:w-1/2 px-3 mb-6">
                                                <label className="block text-[#6B4226] mb-2" htmlFor="name">
                                                    Your Name
                                                </label>
                                                <input
                                                    id="name"
                                                    type="text"
                                                    placeholder="Enter your name"
                                                    className="w-full bg-[#FBF7F1] border border-[#DCCCBD] rounded-3xl py-3 px-4 text-[#4A3428] outline-none"
                                                />
                                            </div>
                                            <div className="w-full md:w-1/2 px-3 mb-6">
                                                <label className="block text-[#6B4226] mb-2" htmlFor="email">
                                                    Email Address
                                                </label>
                                                <input
                                                    id="email"
                                                    type="email"
                                                    placeholder="Enter your email"
                                                    className="w-full bg-[#FBF7F1] border border-[#DCCCBD] rounded-3xl py-3 px-4 text-[#4A3428] outline-none"
                                                />
                                            </div>
                                            <div className="w-full px-3 mb-6">
                                                <label className="block text-[#6B4226] mb-2" htmlFor="subject">
                                                    Subject
                                                </label>
                                                <input
                                                    id="subject"
                                                    type="text"
                                                    placeholder="How can we help?"
                                                    className="w-full bg-[#FBF7F1] border border-[#DCCCBD] rounded-3xl py-3 px-4 text-[#4A3428] outline-none"
                                                />
                                            </div>
                                            <div className="w-full px-3 mb-8">
                                                <label className="block text-[#6B4226] mb-2" htmlFor="message">
                                                    Message
                                                </label>
                                                <textarea
                                                    id="message"
                                                    rows="6"
                                                    placeholder="Write your message"
                                                    className="w-full bg-[#FBF7F1] border border-[#DCCCBD] rounded-3xl py-3 px-4 text-[#4A3428] outline-none"
                                                ></textarea>
                                            </div>
                                            <div className="w-full px-3">
                                                <button
                                                    type="submit"
                                                    className="text-white bg-[#6B4226] border-0 py-2 px-6 focus:outline-none hover:bg-[#54331E] rounded-3xl text-lg"
                                                >
                                                    Send Message
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>

                            <div className="lg:w-1/3 md:w-1/2 w-full px-4">
                                <div className="bg-[#F8F1E9] border border-[#E9DCCF] p-8 rounded-3xl">
                                    <h2 className="text-2xl font-medium text-[#6B4226] mb-8">
                                        Contact Details
                                    </h2>

                                    <div className="mb-8">
                                        <h3 className="text-[#6B4226] font-medium mb-2">Address</h3>
                                        <p className="text-[#756354]">
                                            24 Home Decor Street<br />
                                            Ahmedabad, Gujarat 380001
                                        </p>
                                    </div>

                                    <div className="mb-8">
                                        <h3 className="text-[#6B4226] font-medium mb-2">Phone</h3>
                                        <p className="text-[#756354]">+91 98765 43210</p>
                                    </div>

                                    <div className="mb-8">
                                        <h3 className="text-[#6B4226] font-medium mb-2">Email</h3>
                                        <p className="text-[#756354]">hello@homedecor.com</p>
                                    </div>

                                    <div>
                                        <h3 className="text-[#6B4226] font-medium mb-2">Opening Hours</h3>
                                        <p className="text-[#756354]">
                                            Monday - Saturday<br />
                                            10:00 AM - 7:00 PM
                                        </p>
                                    </div>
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

export default Contact
