import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { FiArrowRight, FiHome } from "react-icons/fi";
import SEO from "./SEO";
import {
  notFoundContent,
  notFoundLinks,
  notFoundSeo,
} from "../data/notFoundData";

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { ease: "easeInOut", duration: 0.6, delay },
});

const linkBase =
  "inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-general-medium text-sm sm:text-base transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-indigo-400";

const linkStyles = {
  primary: `${linkBase} bg-indigo-500 hover:bg-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white dark:text-white shadow-lg`,
  secondary: `${linkBase} bg-secondary-light hover:bg-ternary-light dark:bg-ternary-dark dark:hover:bg-secondary-dark text-ternary-dark dark:text-ternary-light ring-1 ring-gray-200 dark:ring-indigo-900`,
};

const TerminalDot = ({ className }) => (
  <span className={`h-3 w-3 rounded-full ${className}`} aria-hidden="true" />
);

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <section className="container mx-auto flex flex-col items-center justify-center text-center py-16 sm:py-24 min-h-[60vh]">
      <SEO
        title={notFoundSeo.title}
        description={notFoundSeo.description}
        path={notFoundSeo.path}
        noindex={true}
      />

      <motion.p
        {...fadeUp(0.1)}
        className="font-general-bold text-8xl sm:text-9xl leading-none bg-gradient-to-r from-indigo-500 to-indigo-300 dark:from-indigo-400 dark:to-indigo-200 bg-clip-text text-transparent dark:text-transparent select-none"
        aria-hidden="true"
      >
        {notFoundContent.code}
      </motion.p>

      <motion.h1
        {...fadeUp(0.2)}
        className="mt-4 font-general-semibold text-2xl sm:text-3xl lg:text-4xl uppercase text-ternary-dark dark:text-primary-light"
      >
        {notFoundContent.title}
      </motion.h1>

      <motion.p
        {...fadeUp(0.3)}
        className="mt-4 max-w-xl font-general-regular text-base sm:text-lg text-gray-500 dark:text-gray-300"
      >
        {notFoundContent.message}
      </motion.p>

      <motion.div
        {...fadeUp(0.4)}
        className="mt-10 w-full max-w-xl rounded-xl overflow-hidden text-left shadow-xl ring-1 ring-gray-200 dark:ring-indigo-900"
      >
        <div className="flex items-center gap-2 px-4 py-3 bg-ternary-light dark:bg-ternary-dark">
          <TerminalDot className="bg-red-400 dark:bg-red-400" />
          <TerminalDot className="bg-yellow-400 dark:bg-yellow-400" />
          <TerminalDot className="bg-green-400 dark:bg-green-400" />
          <span className="ml-2 font-general-medium text-xs text-gray-500 dark:text-gray-400 truncate">
            {notFoundContent.terminalTitle}
          </span>
        </div>
        <pre className="px-4 py-5 bg-primary-dark dark:bg-secondary-dark text-sm sm:text-base font-mono leading-relaxed whitespace-pre-wrap break-all">
          <code>
            <span className="text-indigo-300 dark:text-indigo-300">$</span>{" "}
            <span className="text-ternary-light dark:text-ternary-light">
              {notFoundContent.terminalCommand} {pathname}
            </span>
            {"\n"}
            <span className="text-red-300 dark:text-red-300">
              {notFoundContent.terminalShell}: {notFoundContent.terminalCommand}:{" "}
              {pathname}:{" "}
              {notFoundContent.terminalError}
            </span>
            {"\n"}
            <span className="text-gray-400 dark:text-gray-400">
              # {notFoundContent.terminalHint}
            </span>
            {"\n"}
            <span className="text-indigo-300 dark:text-indigo-300">$</span>{" "}
            <span className="inline-block w-2 h-4 align-middle bg-ternary-light dark:bg-ternary-light animate-pulse" />
          </code>
        </pre>
      </motion.div>

      <motion.nav
        {...fadeUp(0.5)}
        aria-label={notFoundContent.navLabel}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        {notFoundLinks.map(({ label, to, primary }) => (
          <Link
            key={to}
            to={to}
            className={primary ? linkStyles.primary : linkStyles.secondary}
          >
            {primary ? (
              <FiHome aria-hidden="true" />
            ) : (
              <FiArrowRight aria-hidden="true" />
            )}
            {label}
          </Link>
        ))}
      </motion.nav>
    </section>
  );
};

export default NotFound;
