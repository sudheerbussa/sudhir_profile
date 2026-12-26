import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Sudhir Bussa | Senior Lead, Embedded Software Engineer</title>
        <meta
          name="description"
          content="Portfolio of Sudhir Bussa — Senior Lead, Embedded Software Engineer and Industrial IoT & Firmware Architect in Pune. ESP32, FreeRTOS, Modbus RTU, MQTT, and OTA firmware for field-deployed industrial products."
        />
        <meta
          name="keywords"
          content="Sudhir Bussa, Embedded Software Engineer, Industrial IoT, Firmware Architect, ESP32, ESP32-S3, FreeRTOS, Modbus RTU, MQTT, OTA, Pune"
        />
        <meta property="og:title" content="Sudhir Bussa | Senior Lead, Embedded Software Engineer" />
        <meta
          property="og:description"
          content="Industrial IoT & Firmware Architect specializing in ESP32, FreeRTOS, Modbus RTU, MQTT, and OTA. Field-deployed gateways and embedded products across Oil & Gas retail, Indian Railways, and international sites."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sudhir-profile.vercel.app" />
        <link rel="canonical" href="https://sudhir-profile.vercel.app" />
      </Helmet>

      <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
