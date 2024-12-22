import Image from "next/image";
import { Button } from "@/atoms/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="flex items-center justify-between bg-green-600 p-4 text-white shadow-md">
        <h1 className="text-2xl font-bold">GreenByte Bazaar</h1>
        <nav>
          <a href="#features" className="mx-2 hover:underline">
            Features
          </a>
          <a href="#contact" className="mx-2 hover:underline">
            Contact
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-1 flex-col items-center justify-center bg-green-100 p-8 text-center">
        <h2 className="mb-4 text-4xl font-bold">Welcome to GreenByte Bazaar</h2>
        <p className="mb-8 text-lg">
          Your one-stop shop for eco-friendly tech products.
        </p>
        <Button>Explore Features</Button>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white p-8 text-center">
        <h3 className="mb-6 text-3xl font-bold">Features</h3>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border p-4 shadow-sm">
            <Image
              src="/eco-friendly.svg"
              alt="Eco-friendly"
              width={64}
              height={64}
            />
            <h4 className="mt-4 text-xl font-semibold">
              Eco-friendly Products
            </h4>
            <p className="mt-2">
              All our products are environmentally friendly and sustainable.
            </p>
          </div>
          <div className="rounded-lg border p-4 shadow-sm">
            <Image src="/quality.svg" alt="Quality" width={64} height={64} />
            <h4 className="mt-4 text-xl font-semibold">High Quality</h4>
            <p className="mt-2">
              We ensure the highest quality standards for all our products.
            </p>
          </div>
          <div className="rounded-lg border p-4 shadow-sm">
            <Image src="/support.svg" alt="Support" width={64} height={64} />
            <h4 className="mt-4 text-xl font-semibold">24/7 Support</h4>
            <p className="mt-2">
              Our support team is available 24/7 to assist you with any queries.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-green-600 p-4 text-center text-white shadow-md"
      >
        <p>
          Contact us at{" "}
          <a href="mailto:support@greenbytebazaar.com" className="underline">
            support@greenbytebazaar.com
          </a>
        </p>
        <p>&copy; 2023 GreenByte Bazaar. All rights reserved.</p>
      </footer>
    </div>
  );
}
