import Link from "next/link";
import Image from "next/image";
import { Instagram, Linkedin, Mail, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#1A1A1A] text-white/50 py-20 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 text-white">
              <div className="relative w-10 h-10">
                <Image
                  src="/logo.png"
                  alt="1911 Consulting Logo"
                  fill
                  className="object-contain grayscale"
                  loading="lazy"
                />
              </div>
              <span className="font-headline font-semibold text-xl tracking-tight">
                1911 Consulting
              </span>
            </Link>
            <p className="text-sm font-light leading-relaxed max-w-xs">
              NC State&apos;s first student-run consulting organization partnering exclusively with faculty to solve real institutional challenges.
            </p>
          </div>

          <div>
            <h4 className="text-white text-2xl font-headline font-medium mb-8">Connect with Us</h4>
            <div className="flex gap-6 mb-8">
              <a
                href="https://www.instagram.com/1911consulting/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-white/5 hover:bg-white/10 transition-colors rounded-none"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/company/1911-consulting"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-white/5 hover:bg-white/10 transition-colors rounded-none"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:1911consulting-org@ncsu.edu" className="p-4 bg-white/5 hover:bg-white/10 transition-colors rounded-none">
                <Mail className="w-6 h-6" />
              </a>
            </div>
            <p className="text-base font-light">
              1911consulting-org@ncsu.edu
            </p>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light tracking-widest uppercase">
          <div className="flex items-center gap-4">
            <span>© 2026 1911 Consulting · NC State University</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="opacity-30">Raleigh, North Carolina</span>
            <div className="relative w-6 h-6 ml-2 opacity-20">
              <Image src="/logo.png" alt="1911 Logo Small" fill className="object-contain grayscale" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
