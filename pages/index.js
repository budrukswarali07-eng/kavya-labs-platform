import Head from "next/head";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import DemoCTA from "../components/DemoCTA";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Kavya Labs | Autonomous Enterprise AI Workflows</title>
        <meta
          name="description"
          content="Kavya Labs builds grounded, auditable AI workflow infrastructure for fast-moving enterprise teams. Built in Bengaluru."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-slate-950 text-slate-100">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <HowItWorks />
          <DemoCTA />
        </main>
        <Footer />
      </div>
    </>
  );
}
