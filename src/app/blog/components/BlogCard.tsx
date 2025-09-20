"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import "../styles/BlogCard.css"; // ✅ import CSS

type BlogCardProps = {
  title: string;
  subtitle: string;
  image: string;
  index: number;
};

export default function BlogCard({ title, subtitle, image, index }: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      viewport={{ once: true }}
      className="blog-card"
    >
      <h4 className="blog-subtitle">{subtitle}</h4>
      <h3 className="blog-title">{title}</h3>
      <div className="blog-image">
        <Image src={image} alt={title} width={800} height={600} />
      </div>
    </motion.div>
  );
}
