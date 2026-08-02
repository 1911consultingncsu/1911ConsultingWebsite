
import React from "react";

const items = [
  "Strategy", "Faculty Partnerships", "Data Analysis", "Internal Consulting", 
  "NC State University", "Career Development", "Real Impact", "Student-Led"
];

export default function Marquee() {
  const content = (
    <div className="flex items-center gap-12 pr-12">
      {items.map((item, i) => (
        <React.Fragment key={i}>
          <span className="text-primary font-headline italic font-medium text-sm tracking-wide">
            {item}
          </span>
          <span className="text-primary/30 text-xs">·</span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="bg-accent py-4 border-y border-primary/10 overflow-hidden relative">
      <div className="flex whitespace-nowrap animate-marquee">
        {content}
        {content}
        {content}
        {content}
      </div>
    </div>
  );
}
