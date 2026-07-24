import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Calendar, Mic } from "lucide-react";

const experiences = [
  {
    title: "Senior Lead – Embedded Software Engineer",
    company: "Innotronix Labs & Trading Pvt Ltd",
    period: "Oct 2023 – Present",
    type: "work" as const,
    description: [
      "Leading end-to-end embedded product development—from client requirement analysis through firmware architecture, development, testing, field deployment, to post-deployment support—for Industrial IoT and display systems across BPCL, HPCL, IOCL, NAYARA, JioBP, IGL, and Indian Railways",
      "Architected and developed production-grade firmware for ESP32/ESP32S3/ESP8266-based systems using Embedded C and FreeRTOS",
      "Designed real-time architectures with multitasking, mutex synchronization, task scheduling, watchdog handling, and dual-core task pinning",
      "Built Industrial IoT systems with Wi-Fi, MQTT, OTA upgrades, embedded web configuration, and remote monitoring",
      "Integrated RS485, Modbus RTU, SPI, I2C, UART, ESPNOW, and LoRa; led multilingual display firmware (P8, P10, GLCD, TFT, seven-segment)",
      "Performed PCB bring-up, hardware validation, field validation, and RCA; mentored junior engineers on industrial firmware practices",
    ],
  },
  {
    title: "Embedded Firmware Consultant",
    company: "Smart Logic Technologies (Part-time / Project-based)",
    period: "May 2021 – Sep 2023",
    type: "consulting" as const,
    description: [
      "Developed production firmware on ESP32 and ESP32-S3 for monochrome and RGB DMD systems—display timing, refresh, and content rendering",
      "Built GPS clock, weather monitoring board, and stock board firmware with real-time data on matrix displays",
      "Implemented Wi-Fi AP/STA, HTTP POST/GET for REST API access, and remote content updates",
      "Hosted embedded web applications on microcontrollers for configuration, monitoring, and local device management",
      "Performed custom board bring-up, SPI/I2C/UART peripheral integration, and field validation (concurrent with academic role)",
    ],
  },
  {
    title: "Invited Speaker – Embedded Systems",
    company: "IIT Roorkee — SPARC Workshop on Neuromorphic Computing and Embedded Systems",
    period: "Dec 2025",
    type: "speaking" as const,
    description: [
      "Delivered technical sessions on embedded firmware architecture, FreeRTOS concepts, debugging methodologies, and industrial embedded system development",
    ],
  },
  {
    title: "Assistant Professor – Electronics & Telecommunication Engineering",
    company: "Bharati Vidyapeeth's College of Engineering (Deemed to be University)",
    period: "Sep 2010 – Oct 2023",
    type: "academic" as const,
    description: [
      "Designed and managed embedded systems laboratories; developed hands-on lab curricula for Microcontrollers, Embedded C, VLSI, and Digital Electronics",
      "Supervised 50+ engineering projects in Embedded Systems, IoT, Wireless Communication, Robotics, and Automation",
      "Worked extensively with ARM7 LPC2148, 8051, and PIC18F for interfacing, protocol development, and hardware debugging",
      "Published 11 peer-reviewed research papers in journals and international conferences",
    ],
  },
];

const typeIcon = {
  work: Briefcase,
  consulting: Briefcase,
  academic: GraduationCap,
  speaking: Mic,
};

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-container" ref={ref}>
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          <span className="font-mono text-primary">void</span>{" "}
          Experience
          <span className="font-mono text-primary">()</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* PCB Track Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/30" />

          {experiences.map((exp, index) => {
            const Icon = typeIcon[exp.type];
            return (
              <motion.div
                key={`${exp.title}-${exp.period}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex items-start gap-8 mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: index * 0.15 + 0.3 }}
                    className="relative"
                  >
                    <div className="w-16 h-16 rounded-full bg-card border-4 border-primary flex items-center justify-center glow-primary">
                      <Icon
                        className={`w-6 h-6 ${
                          exp.type === "academic" || exp.type === "speaking"
                            ? "text-accent"
                            : "text-primary"
                        }`}
                      />
                    </div>
                    <div className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-20" />
                  </motion.div>
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:pr-20" : "md:pl-20"} pl-24 md:pl-0`}>
                  <div className="chip-card hover:border-primary/50 transition-all duration-300 relative">
                    <div className="flex items-center gap-2 text-xs font-mono text-primary mb-3">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </div>

                    <h3 className="font-bold text-lg text-foreground mb-1">{exp.title}</h3>
                    <p className="text-sm text-accent font-mono mb-4">{exp.company}</p>

                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">›</span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div
                      className={`absolute top-1/2 -translate-y-1/2 hidden md:block ${
                        index % 2 === 0 ? "-right-8" : "-left-8"
                      }`}
                    >
                      <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-transparent" />
                    </div>
                  </div>
                </div>

                <div className="hidden md:block w-5/12" />
              </motion.div>
            );
          })}

          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="absolute left-8 md:left-1/2 -translate-x-1/2 bottom-0"
          >
            <div className="w-4 h-4 rounded-full bg-primary/50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
