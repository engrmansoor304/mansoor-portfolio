"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/data";
import {
  FaMicrochip, FaEye, FaChartLine, FaChartPie,
  FaDesktop, FaMobileAlt, FaChartBar,
} from "react-icons/fa";
import { HiCheckCircle } from "react-icons/hi";

const ICONS: Record<string, React.ElementType> = {
  cpu: FaMicrochip, eye: FaEye, "trending-up": FaChartLine,
  "bar-chart-2": FaChartBar, "pie-chart": FaChartPie,
  monitor: FaDesktop, smartphone: FaMobileAlt,
};

export default function Services() {
  return (
    <SectionWrapper id="services">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="Services"
          title="What I"
          highlight="Offer"
          subtitle="End-to-end AI and development services tailored to your needs"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] || FaMicrochip;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass rounded-2xl p-6 border border-white/5 hover:border-white/15 transition-all duration-300 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{
                    backgroundColor: `${service.color}20`,
                    border: `1px solid ${service.color}30`,
                    boxShadow: `0 0 20px ${service.color}15`,
                  }}
                >
                  <Icon size={22} style={{ color: service.color }} />
                </div>

                <h3 className="text-white font-bold text-lg mb-2">{service.title}</h3>
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-xs text-slate-400">
                      <HiCheckCircle size={14} style={{ color: service.color }} className="flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}