import React, { useEffect, useRef, useState } from 'react';
import { FaWhatsapp, FaLinkedin, FaGithub, FaEnvelope, FaCheck } from 'react-icons/fa';

const Contacts = () => {
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async (email) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      setCopied(true);
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: se a API de clipboard falhar por permissão do navegador, não quebra o fluxo
      setCopied(false);
    }
  };

  const contacts = [
    {
      id: 1,
      name: "LinkedIn",
      link: "https://www.linkedin.com/in/lucas-santos-da-concei%C3%A7%C3%A3o-182b3622a/",
      icon: <FaLinkedin size={30} />,
      label: "Conectar profissionalmente"
    },
    {
      id: 2,
      name: "GitHub",
      link: "https://github.com/LSCAlbion",
      icon: <FaGithub size={30} />,
      label: "Ver meus códigos"
    },
    {
      id: 3,
      name: "WhatsApp",
      link: "https://wa.me/5562992069322",
      icon: <FaWhatsapp size={30} />,
      label: "Vamos conversar agora"
    },
    {
      id: 4,
      name: "Email",
      link: "mailto:lcssantosdaconceicao@gmail.com",
      icon: <FaEnvelope size={30} />,
      label: "lcssantosdaconceicao@gmail.com"
    }
  ];

  return (
    <section id="contato" className="py-24 px-4 bg-transparent relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-text-primary">
          Vamos trabalhar juntos?
        </h2>
        
        <p className="text-gray-200 mb-12 max-w-xl mx-auto">
          Estou disponível para novos projetos e desafios. 
          Sinta-se à vontade para me chamar no "Zap" ou ver meu perfil profissional.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contacts.map((contact) => {
            const isEmail = contact.name === "Email";
            const cardClasses =
              "group bg-surface/80 backdrop-blur-sm border border-surface-hover p-6 rounded-xl flex items-center gap-6 transition-all duration-300 hover:border-brand hover:-translate-y-1 cursor-pointer w-full text-left";

            if (isEmail) {
              return (
                <button
                  key={contact.id}
                  type="button"
                  onClick={() => handleCopyEmail(contact.label)}
                  aria-label={`Copiar e-mail ${contact.label}`}
                  className={cardClasses}
                >
                  <div className="bg-background/50 p-4 rounded-full text-brand group-hover:bg-brand group-hover:text-white transition-colors shrink-0">
                    {copied ? <FaCheck size={30} /> : contact.icon}
                  </div>

                  <div className="text-left overflow-hidden flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-text-primary group-hover:text-brand transition-colors">
                        {contact.name}
                      </h3>
                      <span
                        aria-live="polite"
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full transition-opacity ${
                          copied
                            ? 'bg-brand/20 text-brand border border-brand/40 opacity-100'
                            : 'text-text-secondary opacity-75 group-hover:opacity-100'
                        }`}
                      >
                        {copied ? 'Copiado!' : 'Clique para copiar'}
                      </span>
                    </div>

                    <p className="text-sm text-gray-200 break-all select-text font-mono">
                      {contact.label}
                    </p>
                  </div>
                </button>
              );
            }

            return (
              <a
                key={contact.id}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClasses}
              >
                <div className="bg-background/50 p-4 rounded-full text-brand group-hover:bg-brand group-hover:text-white transition-colors shrink-0">
                  {contact.icon}
                </div>

                <div className="text-left overflow-hidden">
                  <h3 className="text-xl font-bold text-text-primary group-hover:text-brand transition-colors">
                    {contact.name}
                  </h3>

                  <p className="text-sm text-gray-200 break-all">
                    {contact.label}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contacts;