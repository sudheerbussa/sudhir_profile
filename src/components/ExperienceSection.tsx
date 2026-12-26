import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Calendar, Mic } from "lucide-react";

const experiences = [
  {
    title: "Senior Lead, Embedded Software Engineer",
    company: "Innotronix Labs & Trading Pvt Ltd, Pune",
    period: "Oct 2023 – Present",
    type: "work" as const,
    description: [
      "Led firmware architecture, development, and production releases for 15+ embedded products deployed across 1,000+ industrial sites for Oil & Gas retailers (BPCL, HPCL, IOCL, NAYARA, JioBP, IGL), Indian Railways, and a Dubai client",
      "Reduced field failures by ~40% through root-cause analysis, OTA firmware updates, watchdog/recovery hardening, and reliability engineering in electrically noisy industrial environments",
      "Built multi-node ESP32/ESP32-S3 industrial IoT gateways and hubs with RS485/Modbus RTU dispensers and ATG probes, BLE POS integration, mesh networking, USB, Cellular PPP, and SoftAP",
      "Implemented MQTT cloud sync via SIM module integration, local SQLite storage, embedded web servers, and remote monitoring",
    ],
  },
  {
    title: "Embedded Firmware Consultant",
    company: "Smart Logic Technologies, Pune (Part-time / Project-based)",
    period: "May 2021 – Sep 2023",
    type: "consulting" as const,
    description: [
      "Part-time, project-based consulting alongside academia; together with Innotronix Labs, this work contributes to 5+ years of relevant embedded firmware experience",
      "Developed ESP32 and ESP32-S3 firmware for monochrome and RGB DMD LED displays",
      "Built GPS, weather, and stock ticker board firmware with Wi-Fi AP/STA connectivity",
      "Implemented HTTP REST clients and embedded web interfaces for device configuration and content updates",
    ],
  },
  {
    title: "Invited Speaker – Embedded Systems",
    company: "IIT Roorkee SPARC Workshop",
    period: "Dec 2025",
    type: "speaking" as const,
    description: [
      "Invited speaker on embedded systems at the IIT Roorkee SPARC Workshop",
    ],
  },
  {
    title: "Assistant Professor – Electronics & Telecommunication Engineering",
    company: "Bharati Vidyapeeth's College of Engineering, Pune",
    period: "Sep 2010 – Oct 2023",
    type: "academic" as const,
    description: [
      "Taught embedded systems, microcontrollers, and electronics for 13 years, and built hands-on labs",
      "Supervised 50+ student projects",
      "Published 11 peer-reviewed papers",
      "Earned multiple GATE qualifications",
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
