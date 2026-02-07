import { 
  FaGithub, 
  FaLinkedinIn, 
  FaTwitter
} from "react-icons/fa";

const Contact = () => {
  return (
    <div className="text-center">
      <h2 className="text-2xl md:text-3xl font-serif mb-4">
        Let&apos;s Work Together
      </h2>

      <p className="text-muted leading-7 mb-6 text-sm">
        I&apos;m available for freelance projects and collaborations.
        Feel free to reach out!
      </p>

      {/* CTA */}
      <a
        href="mailto:nithishbaswa1@gamil.com"
        className="inline-block bg-accent px-6 py-2 rounded-lg text-black font-medium hover:opacity-90 transition-opacity text-sm mb-6"
      >
        Send Email
      </a>

      {/* SOCIAL LINKS */}
      <div className="flex justify-center gap-6 text-muted text-lg">
        <a 
          href="https://github.com/Nithish0011" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a 
          href="https://www.linkedin.com/in/nithish-baswa-657459214/"
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
          aria-label="LinkedIn"
        >
          <FaLinkedinIn />
        </a>
        <a 
          href="https://github.com/Nithish0011" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
          aria-label="Twitter/X"
        >
          <FaTwitter />
        </a>
      </div>
    </div>
  );
};

export default Contact;
