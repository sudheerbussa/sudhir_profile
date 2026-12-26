import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Monitor, Clock, Gauge, Train, Fuel, Cloud } from "lucide-react";

const projects = [
  {
    title: "Industrial IoT Gateways & Hubs",
    description:
      "Multi-node ESP32/ESP32-S3 gateways and hubs at Innotronix Labs, with RS485/Modbus RTU dispensers and ATG probes, BLE POS integration, mesh networking, USB, Cellular PPP, and SoftAP.",
    technologies: ["ESP32", "ESP32-S3", "Modbus RTU", "RS485", "BLE", "Mesh Network", "USB", "PPP", "SoftAP"],
    outcomes: [
      "Field-deployed industrial telemetry and control",
      "Dispenser, ATG, and POS connectivity on site",
    ],
    icon: Gauge,
    color: "primary",
  },
  {
    title: "MQTT Cloud Sync & Remote Monitoring",
    description:
      "Gateway firmware with MQTT cloud sync via SIM module integration, local SQLite storage, embedded web servers, and remote monitoring for industrial sites.",
    technologies: ["MQTT", "SIM Module Integration", "SQLite", "Embedded Web Server", "OTA"],
    outcomes: [
      "Cloud telemetry with local data retention",
      "Remote monitoring and OTA firmware updates",
    ],
    icon: Cloud,
    color: "accent",
  },
  {
    title: "Oil & Gas Retail Deployments",
    description:
      "Firmware architecture and production releases at Innotronix Labs for Oil & Gas retailers including BPCL, HPCL, IOCL, NAYARA, JioBP, and IGL.",
    technologies: ["ESP32", "FreeRTOS", "Modbus RTU", "MQTT", "OTA"],
    outcomes: [
      "Part of 15+ products across 1,000+ industrial sites",
      "~40% fewer field failures after reliability work",
    ],
    icon: Fuel,
    color: "primary",
  },
  {
    title: "Indian Railways & Dubai Deployments",
    description:
      "Embedded products and Industrial IoT systems delivered at Innotronix Labs for Indian Railways and a Dubai client, alongside domestic Oil & Gas retail sites.",
    technologies: ["ESP32", "ESP32-S3", "FreeRTOS", "Remote Monitoring"],
    outcomes: [
      "Domestic and international field deployments",
      "Reliability engineering in noisy industrial environments",
    ],
    icon: Train,
    color: "accent",
  },
  {
    title: "DMD LED Display Firmware",
    description:
      "ESP32 and ESP32-S3 firmware for monochrome and RGB DMD LED displays, delivered as part-time consulting with Smart Logic Technologies.",
    technologies: ["ESP32", "ESP32-S3", "DMD", "Wi-Fi"],
    outcomes: [
      "Monochrome and RGB DMD display firmware",
      "Embedded products for display and information boards",
    ],
    icon: Monitor,
    color: "primary",
  },
  {
    title: "GPS, Weather & Stock Ticker Boards",
    description:
      "ESP32/ESP32-S3 firmware for GPS, weather, and stock ticker boards with Wi-Fi AP/STA connectivity, HTTP REST clients, and embedded web interfaces.",
    technologies: ["ESP32", "ESP32-S3", "Wi-Fi AP/STA", "HTTP/REST", "Embedded Web"],
    outcomes: [
      "Connected information boards with REST clients",
      "On-device web interfaces for configuration",
    ],
    icon: Clock,
    color: "accent",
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

                <p className="text-sm text-muted-foreground mb-4">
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
