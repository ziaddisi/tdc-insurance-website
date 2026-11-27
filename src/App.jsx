
import { useState } from "react";
import "./App.css";

import logo from "./assets/images/tdc-logo.png";
import founder from "./assets/images/tareq-aldisi.png";

function App() {
  const [language, setLanguage] = useState("ar");
  const [menuOpen, setMenuOpen] = useState(false);

  const isArabic = language === "ar";

  const content = {
    ar: {
      nav: ["الرئيسية", "من نحن", "خدماتنا", "لماذا TDC", "تواصل معنا"],
      heroTag: "TDC Insurance Brokers",
      heroTitle: "خبرة في التأمين، واهتمام بما يهمك",
      heroText:
        "نرافقك في فهم احتياجاتك التأمينية، ونساعدك في الوصول إلى الخيارات المناسبة من خلال التواصل والمتابعة المهنية.",
      heroButton: "اطلب استشارة",
      aboutTag: "من نحن",
      aboutTitle: "شريكك في فهم احتياجاتك التأمينية",
      aboutText:
        "في TDC Insurance Brokers نؤمن أن العلاقة المهنية تبدأ بالاستماع إلى العميل وفهم احتياجاته. نحرص على تقديم التواصل الواضح والمتابعة والاهتمام بكل استفسار.",
      servicesTag: "ماذا نقدم؟",
      servicesTitle: "خدماتنا",
      servicesText:
        "نبدأ بفهم احتياجاتك، ثم نساعدك في الاستفسار والمتابعة بشأن الخيارات التأمينية المناسبة وفق نطاق الخدمات المعتمد لدينا.",
      services: [
        {
          icon: "01",
          title: "الاستشارات التأمينية",
          text: "مساعدتك على فهم احتياجاتك والاستفسار عن الخيارات التأمينية المناسبة.",
        },
        {
          icon: "02",
          title: "متابعة العملاء",
          text: "التواصل والمتابعة لمساعدتك في إجراءاتك واستفساراتك التأمينية.",
        },
        {
          icon: "03",
          title: "خدمة شخصية",
          text: "الاهتمام بطلبك والتعامل معه بوضوح ومهنية.",
        },
      ],
      whyTag: "لماذا TDC؟",
      whyTitle: "علاقة مهنية مبنية على الثقة",
      reasons: [
        "الاهتمام بفهم احتياجات كل عميل",
        "التواصل الواضح والمتابعة",
        "الخبرة في التعامل مع العملاء",
        "الحرص على تقديم خدمة مهنية",
      ],
      contactTag: "تواصل معنا",
      contactTitle: "يسعدنا الاستماع إليك",
      contactText:
        "أرسل لنا استفسارك، وسنتواصل معك لمناقشة احتياجاتك.",
      name: "الاسم الكامل",
      phone: "رقم الهاتف",
      type: "موضوع الاستفسار",
      message: "اكتب تفاصيل استفسارك",
      send: "إرسال الطلب عبر واتساب",
      select: "اختر موضوع الاستفسار",
      options: [
        "استفسار تأميني عام",
        "طلب استشارة",
        "متابعة معاملة",
        "موضوع آخر",
      ],
      location: "الطيرة، رام الله، فلسطين",
      footer: "جميع الحقوق محفوظة",
    },
    en: {
      nav: ["Home", "About", "Services", "Why TDC", "Contact"],
      heroTag: "TDC Insurance Brokers",
      heroTitle: "Insurance experience. Personal attention.",
      heroText:
        "We help you understand your insurance needs through professional communication, guidance, and follow-up.",
      heroButton: "Request a Consultation",
      aboutTag: "ABOUT US",
      aboutTitle: "Your partner in understanding insurance needs",
      aboutText:
        "At TDC Insurance Brokers, we believe professional relationships begin by listening and understanding each client's needs. We value clear communication and attentive follow-up.",
      servicesTag: "WHAT WE DO",
      servicesTitle: "Our Services",
      servicesText:
        "We start by understanding your needs and help you enquire about and follow up on suitable insurance options within our approved scope of services.",
      services: [
        {
          icon: "01",
          title: "Insurance Guidance",
          text: "Helping you understand your needs and enquire about suitable insurance options.",
        },
        {
          icon: "02",
          title: "Client Follow-up",
          text: "Communication and follow-up to assist with your enquiries and procedures.",
        },
        {
          icon: "03",
          title: "Personal Attention",
          text: "We treat every enquiry with care, clarity, and professionalism.",
        },
      ],
      whyTag: "WHY TDC",
      whyTitle: "A professional relationship built on trust",
      reasons: [
        "Understanding each client's needs",
        "Clear communication and follow-up",
        "Experience in client relations",
        "Commitment to professional service",
      ],
      contactTag: "CONTACT US",
      contactTitle: "We would be happy to hear from you",
      contactText:
        "Send us your enquiry and we will contact you to discuss your needs.",
      name: "Full Name",
      phone: "Phone Number",
      type: "Enquiry Subject",
      message: "Write your enquiry details",
      send: "Send Request via WhatsApp",
      select: "Select an enquiry subject",
      options: [
        "General Insurance Enquiry",
        "Consultation Request",
        "Transaction Follow-up",
        "Other",
      ],
      location: "Al-Tireh, Ramallah, Palestine",
      footer: "All rights reserved",
    },
  };

  const t = content[language];

  const navIds = ["home", "about", "services", "why-us", "contact"];

  function sendWhatsApp(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const phone = form.get("phone");
    const type = form.get("type");
    const message = form.get("message");

    const text = isArabic
      ? `طلب استشارة جديد من موقع TDC%0Aالاسم: ${name}%0Aالهاتف: ${phone}%0Aالموضوع: ${type}%0Aالتفاصيل: ${message}`
      : `New enquiry from TDC website%0AName: ${name}%0APhone: ${phone}%0ASubject: ${type}%0ADetails: ${message}`;

    window.open(
      `https://wa.me/972599334141?text=${encodeURIComponent(
        decodeURIComponent(text)
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <div className={isArabic ? "app arabic" : "app english"} dir={isArabic ? "rtl" : "ltr"}>
      <header className="header">
        <div className="container header-content">
          <a href="#home" className="brand">
            <img src={logo} alt="TDC Insurance Brokers" />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={menuOpen ? "navigation open" : "navigation"}>
            {t.nav.map((item, index) => (
              <a
                key={item}
                href={`#${navIds[index]}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="language-button"
              onClick={() => setLanguage(isArabic ? "en" : "ar")}
            >
              {isArabic ? "EN" : "عربي"}
            </button>
            <a className="header-contact" href="#contact">
              {isArabic ? "تواصل معنا" : "Contact Us"}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-content">
            <div className="hero-copy">
              <span className="eyebrow">{t.heroTag}</span>
              <h1>{t.heroTitle}</h1>
              <p>{t.heroText}</p>

              <div className="hero-buttons">
                <a href="#contact" className="primary-button">
                  {t.heroButton}
                  <span>←</span>
                </a>
                <a href="tel:+972599334141" className="secondary-button">
                  +972 59 933 4141
                </a>
              </div>

              <div className="hero-note">
                <span className="note-line"></span>
                <span>{isArabic ? "TDC Insurance Brokers" : "Professional Insurance Services"}</span>
              </div>
            </div>

            <div className="hero-image">
              <div className="image-frame">
                <img src={founder} alt="TDC Insurance Brokers representative" />
              </div>
              <div className="image-caption">
                <strong>TDC</strong>
                <span>{isArabic ? "وساطة التأمين" : "Insurance Brokers"}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="container about-content">
            <div className="section-heading">
              <span className="eyebrow">{t.aboutTag}</span>
              <h2>{t.aboutTitle}</h2>
            </div>
            <div className="about-description">
              <p>{t.aboutText}</p>
              <a href="#contact" className="text-link">
                {isArabic ? "تواصل معنا لمعرفة المزيد" : "Contact us to learn more"} →
              </a>
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="container">
            <div className="section-intro">
              <span className="eyebrow">{t.servicesTag}</span>
              <h2>{t.servicesTitle}</h2>
              <p>{t.servicesText}</p>
            </div>

            <div className="service-grid">
              {t.services.map((service) => (
                <article className="service-card" key={service.icon}>
                  <span className="service-number">{service.icon}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a href="#contact" aria-label={service.title}>↗</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="why-us section" id="why-us">
          <div className="container why-content">
            <div className="why-heading">
              <span className="eyebrow">{t.whyTag}</span>
              <h2>{t.whyTitle}</h2>
            </div>

            <div className="reasons-list">
              {t.reasons.map((reason, index) => (
                <div className="reason" key={reason}>
                  <span>0{index + 1}</span>
                  <p>{reason}</p>
                  <b>✓</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container contact-layout">
            <div className="contact-info">
              <span className="eyebrow">{t.contactTag}</span>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactText}</p>

              <div className="contact-detail">
                <span>PHONE</span>
                <a href="tel:+972599334141" dir="ltr">+972 59 933 4141</a>
              </div>

              <div className="contact-detail">
                <span>EMAIL</span>
                <a href="mailto:dissi.tareq@gmail.com">dissi.tareq@gmail.com</a>
              </div>

              <div className="contact-detail">
                <span>LOCATION</span>
                <p>{t.location}</p>
              </div>
            </div>

            <form className="contact-form" onSubmit={sendWhatsApp}>
              <label>
                {t.name}
                <input name="name" type="text" required placeholder={t.name} />
              </label>

              <label>
                {t.phone}
                <input name="phone" type="tel" required placeholder={t.phone} />
              </label>

              <label>
                {t.type}
                <select name="type" required defaultValue="">
                  <option value="" disabled>{t.select}</option>
                  {t.options.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>

              <label>
                {t.message}
                <textarea name="message" rows="4" required placeholder={t.message} />
              </label>

              <button type="submit" className="primary-button submit-button">
                {t.send} <span>←</span>
              </button>
              <small>
                {isArabic
                  ? "سيتم فتح واتساب لإرسال طلبك. لا يتم تخزين البيانات في الموقع."
                  : "WhatsApp will open to send your request. This website does not store your data."}
              </small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <img src={logo} alt="TDC Insurance Brokers" />
          <p>© {new Date().getFullYear()} TDC Insurance Brokers. {t.footer}.</p>
          <a href="#home">{isArabic ? "العودة للأعلى ↑" : "Back to top ↑"}</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
