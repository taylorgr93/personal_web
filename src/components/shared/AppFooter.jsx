import {
  FiMail,
  FiGithub,
  FiGitlab,
  FiLinkedin,
  FiMessageSquare,
} from "react-icons/fi";
import { FaNpm, FaWhatsapp } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import {
  CONTACT_EMAIL,
  SMS_NUMBER,
  WHATSAPP_NUMBER,
  feedbackContent,
} from "../../data/feedbackData";

const primaryContacts = [
  {
    id: 1,
    label: "LinkedIn",
    name: "Christopher Taylor Gonzalez",
    icon: <FiLinkedin />,
    link: "https://www.linkedin.com/in/christopher-taylor-gonzalez/",
  },
  {
    id: 2,
    label: "GitHub",
    name: "@taylorgr93",
    icon: <FiGithub />,
    link: "https://github.com/taylorgr93",
  },
  {
    id: 3,
    label: "GitLab",
    name: "@ctgonzalez",
    icon: <FiGitlab />,
    link: "https://gitlab.com/ctgonzalez",
  },
  {
    id: 4,
    label: "npm",
    name: "@taylorgr",
    icon: <FaNpm />,
    link: "https://www.npmjs.com/~taylorgr",
  },
];

const AUTHOR_NAME = "Christopher Taylor Gonzalez";

const FOOTER_BUTTON_STYLES =
  "inline-flex items-center gap-2 px-6 py-3 rounded-lg font-general-medium text-white bg-indigo-500 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-700 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-indigo-400";

const SECONDARY_BUTTON_STYLES =
  "inline-flex items-center gap-2 px-6 py-3 rounded-lg font-general-medium text-indigo-600 dark:text-indigo-300 ring-1 ring-indigo-300 dark:ring-indigo-700 hover:bg-indigo-50 dark:hover:bg-ternary-dark transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-indigo-400";

const buildFeedbackLink = (pageUrl) => {
  const text = `${feedbackContent.messagePrefix} ${pageUrl}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

const buildEmailLink = (pageUrl) => {
  const body = `${feedbackContent.messagePrefix} ${pageUrl}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    feedbackContent.emailSubject
  )}&body=${encodeURIComponent(body)}`;
};

const AppFooter = () => {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();
  const pageUrl = `${window.location.origin}${pathname}`;
  const feedbackLink = buildFeedbackLink(pageUrl);
  const emailLink = buildEmailLink(pageUrl);

  return (
    <div className="container mx-auto">
      <div className="pt-20 sm:pt-30 pb-20 mt-20 border-t-2 border-primary-light dark:border-secondary-dark">
        <div className="w-full max-w-6xl mx-auto px-4">
          <h2 className="font-general-semibold text-2xl sm:text-3xl text-center text-ternary-dark dark:text-primary-light mb-10">
            Let&apos;s work together
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto">
            {primaryContacts.map((contact) => (
              <a
                key={contact.id}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 rounded-xl border border-gray-200 dark:border-ternary-dark bg-secondary-light dark:bg-ternary-dark hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-600 transition-all duration-300"
                aria-label={`${contact.label}: ${contact.name}`}
              >
                <span className="text-3xl text-indigo-500 dark:text-indigo-400 mb-3">
                  {contact.icon}
                </span>
                <span className="font-general-semibold text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                  {contact.label}
                </span>
                <span className="font-general-medium text-sm text-ternary-dark dark:text-ternary-light text-center">
                  {contact.name}
                </span>
              </a>
            ))}
          </div>

          <div className="flex flex-col items-center text-center mb-12">
            <p className="font-general-medium text-base sm:text-lg text-ternary-dark dark:text-ternary-light mb-4">
              {feedbackContent.question}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={feedbackLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={feedbackContent.ariaLabel}
                className={FOOTER_BUTTON_STYLES}
              >
                <FaWhatsapp aria-hidden="true" />
                {feedbackContent.buttonLabel}
              </a>
              <a
                href={emailLink}
                aria-label={feedbackContent.emailAriaLabel}
                className={SECONDARY_BUTTON_STYLES}
              >
                <FiMail aria-hidden="true" />
                {feedbackContent.emailButtonLabel}
              </a>
              <a
                href={`sms:${SMS_NUMBER}`}
                aria-label={feedbackContent.smsAriaLabel}
                className={SECONDARY_BUTTON_STYLES}
              >
                <FiMessageSquare aria-hidden="true" />
                {feedbackContent.smsButtonLabel}
              </a>
            </div>
          </div>

          <div className="text-center text-sm text-gray-500 dark:text-gray-400">
            <p>
              © {currentYear} {AUTHOR_NAME}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppFooter;
