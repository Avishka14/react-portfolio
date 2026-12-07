import { useState } from "react";
import CertificationData from "./CertificationData";
import "./LicensesCertifications.css";

const LicensesCertifications = () => {
  const [selectedCertification, setSelectedCertification] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  const openCertificate = (certification) => {
    setIsClosing(false);
    setSelectedCertification(certification);
  };

  const closeCertificate = () => {
    setIsClosing(true);

    setTimeout(() => {
      setSelectedCertification(null);
      setIsClosing(false);
    }, 250);
  };

  return (
    <section
      className="w-full bg-transparent py-10 animate-[fadeInUp_0.7s_ease-out] md:py-16"
      id="certifications"
    >
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="mb-6 md:mb-8">
          <h2 className="text-2xl font-bold text-black md:text-3xl">
            Licenses & Certifications
          </h2>
          <span className="mt-3 block h-1 w-12 rounded-full bg-[#66D99A]" />
        </div>

        {/* 1 column (list) on mobile, 2 columns (grid) from md up */}
        <div className="grid grid-cols-1 border-t border-gray-200 md:grid-cols-2">
          {CertificationData.map((certification) => (
            <article
              key={certification.id}
              className="
                flex gap-3 border-b border-gray-200 py-4
                sm:gap-5 sm:py-6
                md:flex-col md:gap-4
                md:odd:border-r md:odd:pr-8
                md:even:pl-8
              "
            >
              <button
                type="button"
                onClick={() => openCertificate(certification)}
                className="
                  h-[80px] w-[120px] shrink-0 cursor-pointer overflow-hidden
                  border border-gray-300 bg-white p-0
                  transition-colors duration-200 hover:border-[#66D99A]
                  sm:h-[140px] sm:w-[210px]
                  md:aspect-[16/10] md:h-auto md:w-full
                "
                aria-label={`View ${certification.title}`}
              >
                <img
                  src={certification.image}
                  alt={`${certification.title} certificate`}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </button>

              <div className="flex min-w-0 flex-col justify-center md:justify-start">
                <h3 className="text-sm font-semibold leading-snug text-black sm:text-lg md:text-base lg:text-lg">
                  {certification.title}
                </h3>

                <p className="mt-0.5 text-xs text-gray-600 sm:mt-1 sm:text-base md:text-sm lg:text-base">
                  {certification.provider}
                </p>

                <p className="mt-0.5 text-xs text-gray-500 sm:mt-1 sm:text-base md:text-sm lg:text-base">
                  Issued {certification.issuedDate}
                </p>

                <a
                  href={certification.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative mt-1 w-fit text-xs font-semibold text-black sm:mt-2 sm:text-base md:text-sm lg:text-base"
                >
                  <span className="transition-colors duration-200 group-hover:text-[#66D99A]">
                    Show credential
                  </span>

                  <span className="absolute bottom-[-3px] left-0 h-[2px] w-0 bg-[#66D99A] transition-all duration-300 ease-out group-hover:w-full" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCertification && (
        <div
          className={`certificate-overlay ${
            isClosing ? "certificate-overlay-closing" : ""
          }`}
          onClick={closeCertificate}
        >
          <div
            className={`certificate-container ${
              isClosing ? "certificate-container-closing" : ""
            }`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeCertificate}
              className="absolute -right-3 -top-3 z-10 flex h-9 w-9 items-center justify-center bg-black text-2xl leading-none text-white transition-colors duration-200 hover:bg-[#66D99A] hover:text-black"
              aria-label="Close certificate"
            >
              ×
            </button>

            <img
              src={selectedCertification.image}
              alt={`${selectedCertification.title} certificate`}
              className="block max-h-[90vh] max-w-[90vw] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default LicensesCertifications;