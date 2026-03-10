"use client"

import { motion } from "framer-motion";
import {
  Github,
  Instagram,
  Twitter,
  Youtube
} from "lucide-react";

const footerSections = [
  {
    title: "Links",
    links: [
      ["Github", "https://github.com/Kaifkhan001"],
      ["Instagram", "https://instagram.com"],
      ["Twitter","https://x.com/kaifkhan_7544"],
      ["Youtube","https://youtube.com"],
    ]
  },
  {
    title: "Help and Support",
    links: [
      "Support",
      "Affiliation Program",
      "FAQs",
      "Discord Community",
      "Blog",
      "About Us",
      "Contact Us"
    ]
  },
  {
    title: "Legal",
    links: [
      "License",
      "Privacy Policy",
      "Terms & Condition",
      "Brand Guideline"
    ]
  }
];

export default function Footer() { 
    const urls = [
  "https://github.com/Kaifkhan001",
  "https://instagram.com",
  "https://x.com/kaifkhan_7544",
  "https://youtube.com",
   ];

  return (
    <footer className="border-t bg-gray-200">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div className="flex items-start gap-2 font-semibold text-lg flex-col justify-center ">
              Kaif Khan.  <br /> <span className="text-[12px]">Full-Stack Developer | Building Reliable Web Applications</span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              A CRUD-based web application demonstrating real-world data handling, authentication, and scalable backend architecture using modern web technologies.
            </p>

            <div className="flex gap-4 pt-2">
              {[Github, Instagram, Twitter, Youtube].map((Icon, i) => (
                <motion.a
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  target="_blank"
                  href={urls[i]}
                  className="text-muted-foreground hover:text-black transition"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>

            <div className="pt-4 text-sm">
              <a className="block hover:underline" href="#">
                Roadmap
              </a>
              <a className="block hover:underline" href="#">
                Changelog
              </a>
            </div>
          </motion.div>

          {/* Footer Columns */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <h4 className="mb-4 font-semibold">{section.title}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {section.links.map(link => (
                  Array.isArray(link) ? (
                    <li key={link[0]}>
                    <a
                      href={link[1]}
                      target="_blank"
                      className="hover:text-black transition"
                    >
                      {link[0]}
                    </a>
                  </li>
                  ) : (
                    <li key={link}>
                    <a
                      href={"#pnav"}
                      target="_blank"
                      className="hover:text-black transition"
                    >
                      {link}
                    </a>
                  </li>
                  )
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </footer>
  );
}
