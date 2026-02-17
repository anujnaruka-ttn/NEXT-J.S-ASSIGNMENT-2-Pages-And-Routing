'use client'

export default function About() {

    return (
        <section className="w-full h-[80%] bg-[#36b752be] px-6 flex justify-center-safe items-center-safe border-2
        rounded-md">
            <div className="w-[50%] h-[50%] bg-[#282429ee] flex flex-col justify-center-safe items-center-safe
            font-bold text-2xl rounded-sm gap-4">
                <h1 className="text-3xl font-bold mb-4">
                    About Our Company
                </h1>

                <p className="max-w-[90%] mb-3">
                    We are a technology-driven company focused on building
                    scalable and modern web applications using the latest tools
                    like React and Next.js.
                </p>

                <p className="max-w-[90%] flex flex-col items-center-safe">
                    Our mission is to deliver high-quality software solutions
                    <span className="w-fit text-center">that improve business performance and user experience.</span>
                </p>
            </div>
        </section>
    );
};

