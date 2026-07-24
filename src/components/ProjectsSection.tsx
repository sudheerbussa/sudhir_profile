import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Monitor, Clock, Gauge, Train, Fuel, KeyRound, Cloud } from "lucide-react";

const projects = [
  {
    title: "DMD Display & IoT Boards",
    description:
      "Monochrome and RGB DMD firmware, GPS clock, weather monitoring, and stock board with Wi-Fi AP/STA and HTTP API integration for Smart Logic Technologies.",
    technologies: ["ESP32", "ESP32-S3", "DMD", "Wi-Fi", "HTTP", "Embedded Web"],
    outcomes: [
      "Reliable display refresh & content rendering",
      "MCU-hosted web apps for config & monitoring",
    ],
    icon: Monitor,
    color: "primary",
  },
  {
    title: "Activity Management System (AMS)",
    description:
      "IoT Access Control and Key Management firmware for JioBP retail outlets with RFID, fingerprint, TFT, and electromechanical latches.",
    technologies: ["ESP32", "RS485", "LF/HF RFID", "TFT", "Fingerprint"],
    outcomes: [
      "Real-time authentication workflows at JioBP",
      "Custom RS485 protocol for noisy industrial sites",
    ],
    icon: KeyRound,
    color: "accent",
  },
  {
    title: "Electronic Price Sign (EPS)",
    description:
      "FreeRTOS-based EPS firmware for domestic and international fuel retail (BPCL, JioBP, NAYARA, Dubai) with web price management and OTA.",
    technologies: ["ESP32S3", "ESP8266", "FreeRTOS", "GLCD", "LoRa", "OTA"],
    outcomes: [
      "Deployed across domestic & international sites",
      "Adaptive brightness, sensors, RS485 & LoRa",
    ],
    icon: Gauge,
    color: "primary",
  },
  {
    title: "PAPIS – Indian Railways",
    description:
      "Multilingual Side Destination Board firmware using ESP32S3 and P8 LED displays for passenger announcement and information systems.",
    technologies: ["ESP32S3", "P8 LED", "FreeRTOS", "Multi-language"],
    outcomes: [
      "Real-time train info on public infrastructure",
      "Field-validated continuous-operation stability",
    ],
    icon: Train,
    color: "accent",
  },
  {
    title: "Retail Product Display Unit (RPDU)",
    description:
      "Multilingual P10 LED display systems for Oil & Gas retail clients nationwide (IOCL, BPCL, HPCL, MRPL, NAYARA, AGCL, AG&P, IGL).",
    technologies: ["ESP32", "P10 LED", "ESPNOW", "RS485", "FreeRTOS"],
    outcomes: [
      "Distributed display sync & fault recovery",
      "Client-specific firmware variants & branding",
    ],
    icon: Fuel,
    color: "primary",
  },
  {
    title: "GPS Clock & Weather Boards",
    description:
      "ESP32-based information display products with live time synchronization, sensor acquisition, and API-driven weather data presentation.",
    technologies: ["ESP32", "GPS", "Sensors", "Wi-Fi", "HTTP"],
    outcomes: ["Accurate GNSS-synced time display", "Live weather feeds via REST APIs"],
    icon: Clock,
    color: "accent",
  },
  {
    title: "Stock Board + Embedded Web",
    description:
      "Stock ticker/display board firmware fetching market data via HTTP and hosting a microcontroller web app for configuration and content management.",
    technologies: ["ESP32-S3", "Wi-Fi AP/STA", "REST API", "Embedded Web"],
    outcomes: ["Remote content updates", "On-device config & monitoring UI"],
    icon: Cloud,
    color: "primary",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-container bg-secondary/30" ref={ref}>
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          <span className="font-mono text-accent">[</span>
          Projects
          <span className="font-mono text-accent">]</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full chip-card hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 relative">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`p-3 rounded-lg ${
                      project.color === "primary"
                        ? "bg-primary/10 text-primary"
                        : "bg-accent/10 text-accent"
                    } group-hover:scale-110 transition-transform`}
                  >
                    <project.icon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent led-pulse" />
                    <span className="text-xs font-mono text-muted-foreground">DEPLOYED</span>
                  </div>
                </div>

                <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs font-mono bg-secondary text-muted-foreground rounded border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-xs font-mono text-primary mb-2">// Outcomes</p>
                  <ul className="space-y-1">
                    {project.outcomes.map((outcome, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="text-accent mt-0.5">→</span>
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
