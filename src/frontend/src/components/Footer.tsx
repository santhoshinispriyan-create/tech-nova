import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Cpu,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  const { actor } = useActor();
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !actor) return;
    try {
      setSubscribing(true);
      await actor.subscribeNewsletter(email);
      toast.success("You're subscribed! Welcome to the future.");
      setEmail("");
    } catch {
      toast.error("Subscription failed. Please try again.");
    } finally {
      setSubscribing(false);
    }
  };

  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-blue-200/60 bg-sky-50 relative overflow-hidden"
      data-ocid="footer.section"
    >
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-cyan flex items-center justify-center">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-xl">
                <span className="text-gradient-cyan">TECH</span>
                <span className="text-blue-900 ml-1">NOVA</span>
              </span>
            </div>
            <p className="text-blue-800/70 text-sm leading-relaxed">
              Exploring the frontier of technology. Premium gadgets curated for
              the future-forward.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg border border-blue-200 flex items-center justify-center text-blue-500 hover:text-blue-700 hover:border-blue-400 hover:bg-blue-100 transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-blue-700">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "/" as const },
                { label: "Products", href: "/products" as const },
                { label: "Compare", href: "/compare" as const },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-blue-700/70 hover:text-blue-800 flex items-center gap-1.5 group transition-colors"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-blue-700">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-blue-800/70">
                <MapPin className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />1
                Infinite Loop, Cupertino, CA 95014
              </li>
              <li className="flex items-center gap-2.5 text-sm text-blue-800/70">
                <Phone className="w-4 h-4 text-blue-500 shrink-0" />
                +1 (800) 123-4567
              </li>
              <li className="flex items-center gap-2.5 text-sm text-blue-800/70">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                hello@technova.ai
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-blue-700">
              Newsletter
            </h4>
            <p className="text-sm text-blue-800/70">
              Get the latest tech drops and exclusive deals.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-ocid="newsletter.input"
                className="bg-white/80 border-blue-200 focus:border-blue-400 focus:ring-blue-200 text-sm"
              />
              <Button
                type="submit"
                disabled={subscribing}
                data-ocid="newsletter.submit_button"
                className="w-full bg-cyan text-white hover:bg-cyan-bright font-semibold text-sm btn-glow"
              >
                {subscribing ? (
                  "Subscribing..."
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5 mr-1.5" />
                    Subscribe
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-blue-200/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-blue-700/60">
            © {year} TECH NOVA. All rights reserved.
          </p>
          <p className="text-xs text-blue-700/60">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
