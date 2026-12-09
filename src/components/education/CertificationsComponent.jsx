import { FiAward, FiExternalLink } from "react-icons/fi";
import { certificationLabels } from "../../data/certificationsData";

export const CertificationsComponent = ({ heading, certifications }) => {
  if (!certifications.length) return null;

  return (
    <section
      aria-labelledby="certifications-heading"
      className="py-8 px-4"
    >
      <div className="max-w-4xl mx-auto">
        <h3
          id="certifications-heading"
          className="font-general-semibold text-xl sm:text-2xl text-ternary-dark dark:text-ternary-light mb-6"
        >
          {heading}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="flex gap-4 p-5 rounded-xl bg-secondary-light dark:bg-ternary-dark ring-1 ring-gray-200 dark:ring-indigo-900 shadow-lg"
            >
              <span
                className="shrink-0 flex items-center justify-center h-10 w-10 rounded-full bg-ternary-light dark:bg-secondary-dark text-indigo-500 dark:text-indigo-400 text-xl"
                aria-hidden="true"
              >
                <FiAward />
              </span>

              <div className="flex flex-col min-w-0">
                <span className="text-sm font-general-medium text-gray-400 dark:text-gray-500">
                  {cert.issued}
                </span>
                <h4 className="font-general-semibold text-base sm:text-lg text-ternary-dark dark:text-ternary-light">
                  {cert.title}
                </h4>
                <p className="font-general-medium text-indigo-500 dark:text-indigo-400">
                  {cert.issuer}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {certificationLabels.instructor}: {cert.instructor}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 break-all">
                  {certificationLabels.credentialId}: {cert.credentialId}
                </p>

                {cert.file && (
                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${certificationLabels.viewCertificate}: ${cert.title}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-general-medium text-indigo-500 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors duration-300"
                  >
                    <FiExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
                    {certificationLabels.viewCertificate}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
