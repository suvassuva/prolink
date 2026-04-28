import React from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

export const Avatar = ({
  src,
  alt,
  size = "md",
  className,
}: {
  src?: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) => {
  const sizes = {
    sm: "w-12 h-12",
    md: "w-20 h-20",
    lg: "w-32 h-32",
    xl: "w-40 h-40",
  };

  return (
    <div
      className={cn(
        "rounded-full border-4 border-white overflow-hidden bg-accent shrink-0",
        sizes[size],
        className
      )}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-600 font-bold text-xl uppercase">
          {alt.substring(0, 1)}
        </div>
      )}
    </div>
  );
};

export const SocialLinkCard = ({
  icon: Icon,
  label,
  href,
  color = "bg-primary",
}: {
  icon: React.ComponentType<any>;
  label: string;
  href: string;
  color?: string;
}) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ x: 4 }}
    className="flex items-center p-4 bg-white rounded-2xl shadow-sm border border-black/5 hover:shadow-md transition-shadow group"
  >
    <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white mr-4 shrink-0", color)}>
      <Icon size={20} />
    </div>
    <span className="font-medium text-foreground group-hover:text-primary transition-colors">{label}</span>
    <div className="ml-auto text-black/20 group-hover:text-primary transition-colors">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
    </div>
  </motion.a>
);

export const ServiceCard = ({
  title,
  price,
  image,
  onEnquire,
}: {
  title: string;
  price: string;
  image?: string;
  onEnquire?: () => void;
}) => (
  <div className="bg-white rounded-2xl shadow-sm border border-black/5 overflow-hidden flex flex-col h-full card-hover">
    <div className="h-40 bg-accent relative overflow-hidden">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={title} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-black/10">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
        </div>
      )}
    </div>
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="font-bold text-lg mb-1">{title}</h3>
      <p className="text-primary font-semibold mb-4">{price}</p>
      <button 
        onClick={onEnquire}
        className="mt-auto w-full py-2 bg-blue-50 text-primary font-medium rounded-xl hover:bg-blue-100 transition-colors"
      >
        Enquire
      </button>
    </div>
  </div>
);
