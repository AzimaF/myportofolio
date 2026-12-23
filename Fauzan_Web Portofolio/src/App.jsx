import React, { useEffect } from 'react';
import ScrollReveal from 'scrollreveal';

function App() {
  useEffect(() => {
    const swiperScript = document.createElement('script');
    swiperScript.src = './packages/js/swiper-bundle.min.js';
    swiperScript.async = false;
    document.body.appendChild(swiperScript);

    const mainScript = document.createElement('script');
    mainScript.src = './packages/js/main.js';
    mainScript.async = false;
    document.body.appendChild(mainScript);

    return () => {
      document.body.removeChild(swiperScript);
      document.body.removeChild(mainScript);
    };
  }, []);

  useEffect(() => {
    const sr = ScrollReveal({
      origin: 'top',
      distance: '60px',
      duration: 2500,
      delay: 400,
      reset: true,
      viewFactor: 0.0
    });

    sr.reveal(`.home__data, .about__img, .skills__content, .qualification__tabs`);
    sr.reveal(`.home__img, .about__data`, { delay: 600 });
    sr.reveal(`.contact__container`, { interval: 100, reset: false });
    sr.reveal(`.section__title, .section__subtitle`, { origin: 'left' });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target.classList.contains('portfolio__container')) {
            entry.target.classList.toggle('portfolio__visible', entry.isIntersecting);
          } else if (entry.target.classList.contains('qualification__data')) {
            entry.target.classList.toggle('qualification__visible', entry.isIntersecting);
          }
        });
      },
      { threshold: 0.15 }
    );

    const portfolioEl = document.querySelector('.portfolio__container');
    if (portfolioEl) observer.observe(portfolioEl);

    const qualItems = document.querySelectorAll('.qualification__data');
    qualItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <>


      <header className="header" id="header">
        <nav className="nav container">
          <a className="nav__logo" href="#">Fauzan Azima</a>
          <div className="nav__menu" id="nav-menu">
            <ul className="nav__list grid">
              <li className="nav__item">
                <a className="nav__link" href="#home">
                  <i className="uil uil-estate nav__icon"></i>Home
                </a>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="#about">
                  <i className="uil uil-user nav__icon"></i>About
                </a>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="#skills">
                  <i className="uil uil-file-alt nav__icon"></i>Skills
                </a>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="#qualification">
                  <i className="uil uil-scenery nav__icon"></i>Qualification
                </a>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="#portfolio">
                  <i className="uil uil-scenery nav__icon"></i>Portfolio
                </a>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="#contact">
                  <i className="uil uil-message nav__icon"></i>Contact
                </a>
              </li>
            </ul>
            <i className="uil uil-times nav__close" id="nav-close"></i>
          </div>
          <div className="nav__btns">

            <i className="uil uil-moon change-theme" id="theme-button"></i>
            <div className="nav__toggle" id="nav-toggle">
              <i className="uil uil-apps"></i>
            </div>
          </div>
        </nav>
      </header>

      <main className="main">

        <section className="home section" id="home">
          <div className="home__container container grid">
            <div className="home__content grid">
              <div className="home__social">
                <a className="home__social-icon" href="https://www.linkedin.com/in/fauzan-azima-1708452a5/" target="_blank">
                  <i className="uil uil-linkedin-alt"></i>
                </a>
                <a className="home__social-icon" href="https://www.instagram.com/faoezan.a/?hl=en" target="_blank">
                  <i className="uil uil-instagram-alt"></i>
                </a>
                <a className="home__social-icon" href="https://github.com/AzimaF" target="_blank">
                  <i className="uil uil-github-alt"></i>
                </a>
              </div>
              <div className="home__img">
                <svg className="home__blob" viewBox="0 0 200 187" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
                  <mask id="mask0" maskType="alpha">
                    <path d="M190.312 36.4879C206.582 62.1187 201.309 102.826 182.328 134.186C163.346 165.547 
                                    130.807 187.559 100.226 186.353C69.6454 185.297 41.0228 161.023 21.7403 129.362C2.45775 
                                    97.8511 -7.48481 59.1033 6.67581 34.5279C20.9871 10.1032 59.7028 -0.149132 97.9666 
                                    0.00163737C136.23 0.303176 174.193 10.857 190.312 36.4879Z" />
                  </mask>
                  <g mask="url(#mask0)">
                    <path d="M190.312 36.4879C206.582 62.1187 201.309 102.826 182.328 134.186C163.346 
                                    165.547 130.807 187.559 100.226 186.353C69.6454 185.297 41.0228 161.023 21.7403 
                                    129.362C2.45775 97.8511 -7.48481 59.1033 6.67581 34.5279C20.9871 10.1032 59.7028 
                                    -0.149132 97.9666 0.00163737C136.23 0.303176 174.193 10.857 190.312 36.4879Z" />
                    <image className="home__blob-img" x="" xlinkHref="./packages/images/FAUZAN_BEBAS.JPG" />
                  </g>
                </svg>
              </div>
              <div className="home__data">
                <h1 className="home__title">Hi, I'am Fauzan Azima</h1>
                <h3 className="home__subtitle">Fullstack Developer, Machine Learning Engineer &amp; Ui/Ux Design</h3>
                <p className="home__description">Experience in Web & Mobile Development, Ui/Ux Design, Machine Learning Engineer, Graphic Design, and Informatics Teacher.</p>
                <a className="button button--flex home__button" href="#contact">
                  Contact Me<i className="uil uil-message button__icon"></i>
                </a>
              </div>
            </div>
            <div className="home__scroll">
              <a className="home__scroll-button button--flex" href="#about">
                <i className="uil uil-mouse-alt home__scroll-mouse"></i>
                <span className="home__scroll-name">Scroll Down</span>
                <i className="uil uil-arrow-down home__scroll-arrow"></i>
              </a>
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <h2 className="section__title">About Me</h2>
          <span className="section__subtitle">My Introduction</span>
          <div className="about__container container grid">
            <img alt="" className="about__img" src="./packages/images/Pass Foto Biru.png" />
            <div className="about__data">
              <p className="about__description">
                Seorang lulusan Teknik Informatika Universitas Muhammadiyah Jakarta (IPK 3.74) yang terpilih sebagai lulusan hafizh terbaik. Memiliki keahlian teknis mendalam sebagai Full-stack Developer, Android Developer (Alumni Bangkit Batch 2), dan Machine Learning Engineer (Alumni Coding Camp 2025). Menggabungkan pengalaman praktis dalam pengembangan perangkat lunak dengan keterampilan pedagogis dan komunikasi yang kuat.
              </p>
              <div className="about__info">
                <div>
                  <span className="about__info-title">02+</span>
                  <span className="about__info-name">Years <br /> experience</span>
                </div>
                <div>
                  <span className="about__info-title">15+</span>
                  <span className="about__info-name">Completed <br /> certifications</span>
                </div>
                <div>
                  <span className="about__info-title">01+</span>
                  <span className="about__info-name">companies<br />worked</span>
                </div>
              </div>
              <div className="about__buttons">
                <a className="button button--flex" download="CV Fauzan Azima.pdf" href="./packages/pdf/CV Fauzan Azima.pdf">
                  Download CV<i className="uil uil-download-alt button__icon"></i>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <h2 className="section__title">Skills</h2>
          <span className="section__subtitle">My technical level</span>
          <div className="skills__container container grid">
            <div>
              <div className="skills__content skills__open">
                <div className="skills__header">
                  <i className="uil uil-analytics skills__icon"></i>
                  <div>
                    <h1 className="skills__title">Development</h1>
                    <span className="skills__subtitle">Intermediate Level</span>
                  </div>
                  <i className="uil uil-angle-down skills__arrow"></i>
                </div>
                <div className="skills__list grid">
                  <div className="skills__data">
                    <div className="skills__titles">
                      <h3 className="skills__name">Fullstack Developer</h3>
                      <span className="skills__number">70%</span>
                    </div>
                    <div className="skills__bar">
                      <span className="skills__percentage skills__python" style={{ width: '70%' }}></span>
                    </div>
                  </div>
                  <div className="skills__data">
                    <div className="skills__titles">
                      <h3 className="skills__name">Android Developer</h3>
                      <span className="skills__number">70%</span>
                    </div>
                    <div className="skills__bar">
                      <span className="skills__percentage skills__tab" style={{ width: '70%' }}></span>
                    </div>
                  </div>
                  <div className="skills__data">
                    <div className="skills__titles">
                      <h3 className="skills__name">Machine Learning</h3>
                      <span className="skills__number">70%</span>
                    </div>
                    <div className="skills__bar">
                      <span className="skills__percentage skills__sql" style={{ width: '70%' }}></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="skills__content skills__close">
                <div className="skills__header">
                  <i className="uil uil-users-alt skills__icon"></i>
                  <div>
                    <h1 className="skills__title">Soft Skills</h1>
                    <span className="skills__subtitle">Advanced Level</span>
                  </div>
                  <i className="uil uil-angle-down skills__arrow"></i>
                </div>
                <div className="skills__list grid">
                  <div className="skills__data">
                    <div className="skills__titles">
                      <h3 className="skills__name">Leadership</h3>
                      <span className="skills__number">90%</span>
                    </div>
                    <div className="skills__bar">
                      <span className="skills__percentage skills__html" style={{ width: '90%' }}></span>
                    </div>
                  </div>
                  <div className="skills__data">
                    <div className="skills__titles">
                      <h3 className="skills__name">Public Speaking</h3>
                      <span className="skills__number">90%</span>
                    </div>
                    <div className="skills__bar">
                      <span className="skills__percentage skills__css" style={{ width: '90%' }}></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="skills__content skills__close">
                <div className="skills__header">
                  <i className="uil uil-palette skills__icon"></i>
                  <div>
                    <h1 className="skills__title">Design &amp; Microsoft</h1>
                    <span className="skills__subtitle">Advanced Level</span>
                  </div>
                  <i className="uil uil-angle-down skills__arrow"></i>
                </div>
                <div className="skills__list grid">
                  <div className="skills__data">
                    <div className="skills__titles">
                      <h3 className="skills__name">Graphic Designer</h3>
                      <span className="skills__number">90%</span>
                    </div>
                    <div className="skills__bar">
                      <span className="skills__percentage skills__js" style={{ width: '90%' }}></span>
                    </div>
                  </div>
                  <div className="skills__data">
                    <div className="skills__titles">
                      <h3 className="skills__name">Ui/Ux Design</h3>
                      <span className="skills__number">90%</span>
                    </div>
                    <div className="skills__bar">
                      <span className="skills__percentage skills__js" style={{ width: '90%' }}></span>
                    </div>
                  </div>
                  <div className="skills__data">
                    <div className="skills__titles">
                      <h3 className="skills__name">Microsoft Office</h3>
                      <span className="skills__number">90%</span>
                    </div>
                    <div className="skills__bar">
                      <span className="skills__percentage skills__js" style={{ width: '90%' }}></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
</section>

        <section className="qualification__section" id="qualification">
          <h2 className="section__title">Qualification</h2>
          <span className="section__subtitle">My personal journey</span>
          <div className="qualification__container container">
            <div className="qualification__tabs">
              <div className="qualification__button button--flex qualification__active" data-target="#education">
                <i className="uil uil-graduation-cap qualification__icon"></i>
                Education
              </div>
              <div className="qualification__button button--flex" data-target="#work">
                <i className="uil uil-briefcase-alt qualification__icon"></i>
                Experience
              </div>
            </div>
            <div className="qualification__sections">

              <div className="qualification__content qualification__active" data-content="" id="education">

                <div className="qualification__data">
                  <div>
                    <h3 className="qualification__title">Tahfidz Senior High School</h3>
                    <span className="qualification__subtitle">Baitul Qur'an Depok</span>
                    <span className="qualification__subtitle" style={{display: 'block', marginTop: '0.25rem', fontSize: '0.813rem'}}>Tasmi 20 Juz Bil Ghaib</span>
                    <div className="qualification__calendar">
                      <i className="uil uil-calendar-alt"></i>
                      2018 - 2020
                    </div>
                  </div>
                  <div>
                    <span className="qualification__rounder"></span>
                    <span className="qualification__line"></span>
                  </div>
                </div>

                <div className="qualification__data">
                  <div></div>
                  <div>
                    <span className="qualification__rounder"></span>
                    <span className="qualification__line"></span>
                  </div>
                  <div>
                    <h3 className="qualification__title">Informatic Engineering - Bachelor's Degree</h3>
                    <span className="qualification__subtitle">Universitas Muhammadiyah Jakarta</span>
                    <span className="qualification__subtitle" style={{display: 'block', marginTop: '0.25rem', fontSize: '0.813rem'}}>IPK 3,74 &amp; Wisudawan Hafiz Terbaik</span>
                    <div className="qualification__calendar">
                      <i className="uil uil-calendar-alt"></i>
                      2022 - 2026
                    </div>
                  </div>
                </div>

              </div>
<div className="qualification__content" data-content="" id="work">

                <div className="qualification__data">
                  <div></div>
                  <div>
                    <span className="qualification__rounder"></span>
                    <span className="qualification__line"></span>
                  </div>
                  <div>
                    <h3 className="qualification__title">Web &amp; App Developer</h3>
                    <span className="qualification__subtitle">PT. Radio Elshinta</span>
                    <span className="qualification__subtitle" style={{display: 'block', marginTop: '0.25rem', fontSize: '0.813rem'}}>Developed web and mobile applications, including an employee attendance system for HR and a digital asset tracking system for General Affairs.</span>
                    <div className="qualification__calendar">
                      <i className="uil uil-calendar-alt"></i>
                      09/2026 - Present
                    </div>
                  </div>
                </div>

                <div className="qualification__data">
                  <div>
                    <h3 className="qualification__title">Teacher</h3>
                    <span className="qualification__subtitle">SMK Letris Indonesia 1</span>
                    <span className="qualification__subtitle" style={{display: 'block', marginTop: '0.25rem', fontSize: '0.813rem'}}>Teaching Computer and Network Engineering Subjects to 10th and 11th grade students.</span>
                    <div className="qualification__calendar">
                      <i className="uil uil-calendar-alt"></i>
                      09/2024 - 01/2025
                    </div>
                  </div>
                  <div>
                    <span className="qualification__rounder"></span>
                    <span className="qualification__line"></span>
                  </div>
                </div>
                
                <div className="qualification__data">
                  <div></div>
                  <div>
                    <span className="qualification__rounder"></span>
                    <span className="qualification__line"></span>
                  </div>
                  <div>
                    <h3 className="qualification__title">AIK Tahsin TUTOR</h3>
                    <span className="qualification__subtitle">Universitas Muhammadiyah Jakarta</span>
                    <span className="qualification__subtitle" style={{display: 'block', marginTop: '0.25rem', fontSize: '0.813rem'}}>Teaching Tahsin New and old students based on predetermined levels.</span>
                    <div className="qualification__calendar">
                      <i className="uil uil-calendar-alt"></i>
                      02/2024 - Present
                    </div>
                  </div>
                </div>

                <div className="qualification__data">
                  <div>
                    <h3 className="qualification__title">Laboratory Research Assistant</h3>
                    <span className="qualification__subtitle">Universitas Muhammadiyah Jakarta</span>
                    <span className="qualification__subtitle" style={{display: 'block', marginTop: '0.25rem', fontSize: '0.813rem'}}>Teaching Student Practicum and Computer Maintenance.</span>
                    <div className="qualification__calendar">
                      <i className="uil uil-calendar-alt"></i>
                      10/2023 - Present
                    </div>
                  </div>
                  <div>
                    <span className="qualification__rounder"></span>
                    <span className="qualification__line"></span>
                  </div>
                </div>
                
                <div className="qualification__data">
                  <div></div>
                  <div>
                    <span className="qualification__rounder"></span>
                    <span className="qualification__line"></span>
                  </div>
                  <div>
                    <h3 className="qualification__title">Studi Independen (Coding Camp)</h3>
                    <span className="qualification__subtitle">DBS Foundation</span>
                    <span className="qualification__subtitle" style={{display: 'block', marginTop: '0.25rem', fontSize: '0.813rem'}}>Graduate Award Participants in the Machine Learning Department.</span>
                    <div className="qualification__calendar">
                      <i className="uil uil-calendar-alt"></i>
                      10/2023 - Present
                    </div>
                  </div>
                </div>

                <div className="qualification__data">
                  <div>
                    <h3 className="qualification__title">Studi Independen (Bangkit Academy)</h3>
                    <span className="qualification__subtitle">Android Development</span>
                    <span className="qualification__subtitle" style={{display: 'block', marginTop: '0.25rem', fontSize: '0.813rem'}}>Graduated from Bangkit Academy batch 2 with a major in Android Development.</span>
                    <div className="qualification__calendar">
                      <i className="uil uil-calendar-alt"></i>
                      2023 - 2024
                    </div>
                  </div>
                  <div>
                    <span className="qualification__rounder"></span>
                    <span className="qualification__line"></span>
                  </div>
                </div>

                <div className="qualification__data">
                  <div></div>
                  <div>
                    <span className="qualification__rounder"></span>
                    <span className="qualification__line"></span>
                  </div>
                  <div>
                    <h3 className="qualification__title">Futsal Coach</h3>
                    <span className="qualification__subtitle">MI Al-Munawwarah</span>
                    <span className="qualification__subtitle" style={{display: 'block', marginTop: '0.25rem', fontSize: '0.813rem'}}>3rd place in Larangan neighbourhood.</span>
                    <div className="qualification__calendar">
                      <i className="uil uil-calendar-alt"></i>
                      07/2023 - 07/2024
                    </div>
                  </div>
                </div>

                <div className="qualification__data">
                  <div>
                    <h3 className="qualification__title">Tahfidz Teacher</h3>
                    <span className="qualification__subtitle">Rumah Qur'an Insan Mulia Meruya</span>
                    <span className="qualification__subtitle" style={{display: 'block', marginTop: '0.25rem', fontSize: '0.813rem'}}>Teaching children aged 8 to 15 years.</span>
                    <div className="qualification__calendar">
                      <i className="uil uil-calendar-alt"></i>
                      09/2022 - 07/2024
                    </div>
                  </div>
                  <div>
                    <span className="qualification__rounder"></span>
                  </div>
                </div>

              </div>
            </div>
          </div></section>

        <section className="portfolio section" id="portfolio">
          <h2 className="section__title">Portfolio</h2>
          <span className="section__subtitle">Most recent works</span>
          <div className="portfolio__container container swiper-container">
            <div className="swiper-wrapper">

              <div className="portfolio__content grid swiper-slide">
                <img alt="" className="portfolio__img" src="./packages/images/ehrms.png" />
                <div className="portfolio_">
                  <h3 className="portfolio__title">EHRMS (Elshinta HRMS)</h3>
                  <p className="portfolio__description">Sistem Manajemen SDM untuk PT. Radio Elshinta dengan fitur absensi berbasis geofencing, notifikasi real-time FCM, RESTful API, dan pencegahan fake GPS.</p>
                  <a className="button button--flex button--small portfolio__button" href="https://absen.elshinta.co.id/ehrms/login" target="_blank">
                    Demo
                    <i className="uil uil-arrow-right button__icon"></i>
                  </a>
                </div>
              </div>

              <div className="portfolio__content grid swiper-slide">
                <img alt="" className="portfolio__img" src="./packages/images/porto-game.jpeg" />
                <div className="portfolio_">
                  <h3 className="portfolio__title">Porto Game</h3>
                  <p className="portfolio__description">Website portofolio interaktif bergaya game yang menampilkan profil, pengalaman, dan karya secara kreatif.</p>
                  <a className="button button--flex button--small portfolio__button" href="https://azimaf.github.io/web-porto-game/" target="_blank">
                    Demo
                    <i className="uil uil-arrow-right button__icon"></i>
                  </a>
                </div>
              </div>

              <div className="portfolio__content grid swiper-slide">
                <img alt="" className="portfolio__img" src="./packages/images/Florys.jpg" />
                <div className="portfolio_">
                  <h3 className="portfolio__title">Florys</h3>
                  <p className="portfolio__description">Aplikasi observasi dan pengenalan penyakit daun tanaman (Flora Leaf Observation &amp; Recognition System).</p>
                  <a className="button button--flex button--small portfolio__button" href="https://github.com/AzimaF/Florys" target="_blank">
                    Demo
                    <i className="uil uil-arrow-right button__icon"></i>
                  </a>
                </div>
              </div>

              <div className="portfolio__content grid swiper-slide">
                <img alt="" className="portfolio__img" src="./packages/images/catcare.jpg" />
                <div className="portfolio_">
                  <h3 className="portfolio__title">CatCare</h3>
                  <p className="portfolio__description">Aplikasi web deteksi kesehatan kucing menggunakan metode Random Forest.</p>
                  <a className="button button--flex button--small portfolio__button" href="https://catcare-nine.vercel.app" target="_blank">
                    Demo
                    <i className="uil uil-arrow-right button__icon"></i>
                  </a>
                </div>
              </div>

              <div className="portfolio__content grid swiper-slide">
                <img alt="" className="portfolio__img" src="./packages/images/BYD.png" />
                <div className="portfolio_">
                  <h3 className="portfolio__title">BYD BIPO Serpong</h3>
                  <p className="portfolio__description">Website company profile interaktif untuk dealer resmi BYD BIPO Serpong.</p>
                  <a className="button button--flex button--small portfolio__button" href="https://byddealerserpong.com" target="_blank">
                    Demo
                    <i className="uil uil-arrow-right button__icon"></i>
                  </a>
                </div>
              </div>

              <div className="portfolio__content grid swiper-slide">
                <img alt="" className="portfolio__img" src="./packages/images/Wuling.png" />
                <div className="portfolio_">
                  <h3 className="portfolio__title">Wuling MIMOSA BSD</h3>
                  <p className="portfolio__description">Website company profile interaktif untuk dealer resmi Wuling MIMOSA BSD.</p>
                  <a className="button button--flex button--small portfolio__button" href="https://wulingdealerbsd.com" target="_blank">
                    Demo
                    <i className="uil uil-arrow-right button__icon"></i>
                  </a>
                </div>
              </div>
              
              <div className="portfolio__content grid swiper-slide">
                <img alt="" className="portfolio__img" src="./packages/images/Mister-White.png" />
                <div className="portfolio_">
                  <h3 className="portfolio__title">Mister White Games</h3>
                  <p className="portfolio__description">Sebuah project pengembangan aplikasi web untuk Mister White Games.</p>
                  <a className="button button--flex button--small portfolio__button" href="https://azimaf.github.io/mister-white/" target="_blank">
                    Demo
                    <i className="uil uil-arrow-right button__icon"></i>
                  </a>
                </div>
              </div>
              
              <div className="portfolio__content grid swiper-slide">
                <img alt="" className="portfolio__img" src="./packages/images/LMS.png" />
                <div className="portfolio_">
                  <h3 className="portfolio__title">Learning Management System</h3>
                  <p className="portfolio__description">Sistem Manajemen Pembelajaran (LMS) yang dikembangkan untuk SMP Muhammadiyah 36.</p>
                  <a className="button button--flex button--small portfolio__button" href="https://azimaf.github.io/lms-uks/" target="_blank">
                    Demo
                    <i className="uil uil-arrow-right button__icon"></i>
                  </a>
                </div>
              </div>

              <div className="portfolio__content grid swiper-slide">
                <img alt="" className="portfolio__img" src="./packages/images/Sistem-Rekomendasi-Film.png" />
                <div className="portfolio_">
                  <h3 className="portfolio__title">Sistem Rekomendasi Film</h3>
                  <p className="portfolio__description">Project sistem rekomendasi film yang telah dibuat ke dalam web.</p>
                  <a className="button button--flex button--small portfolio__button" href="https://github.com/AzimaF/sistem-rekomendasi-film/tree/main" target="_blank">
                    Demo
                    <i className="uil uil-arrow-right button__icon"></i>
                  </a>
                </div>
              </div>

              <div className="portfolio__content grid swiper-slide">
                <img alt="" className="portfolio__img" src="./packages/images/Web-Photoboth.png" />
                <div className="portfolio_">
                  <h3 className="portfolio__title">Web Photobooth</h3>
                  <p className="portfolio__description">Project aplikasi photobooth berbasis web yang interaktif.</p>
                  <a className="button button--flex button--small portfolio__button" href="https://azimaf.github.io/web-photoboth/" target="_blank">
                    Demo
                    <i className="uil uil-arrow-right button__icon"></i>
                  </a>
                </div>
              </div>

              <div className="portfolio__content grid swiper-slide">
                <img alt="" className="portfolio__img" src="./packages/images/generative-ai.png" />
                <div className="portfolio_">
                  <h3 className="portfolio__title">Generative AI</h3>
                  <p className="portfolio__description">Project belajar fundamental Generative AI.</p>
                  <a className="button button--flex button--small portfolio__button" href="https://github.com/AzimaF/belajar-fundamental-generative-ai" target="_blank">
                    Demo
                    <i className="uil uil-arrow-right button__icon"></i>
                  </a>
                </div>
              </div>

            </div>

            <div className="swiper-button-next">
              <i className="uil uil-angle-right-b swiper-portfolio-icon"></i>
            </div>
            <div className="swiper-button-prev">
              <i className="uil uil-angle-left-b swiper-portfolio-icon"></i>
            </div>

            <div className="swiper-pagination"></div>
          </div>
        </section>
        <div className="prt" style={{ marginTop: "50px" }}>
          <a className="button button--flex" download="" href="./packages/pdf/Portofolio.pdf">
            Download Portfolio<i className="uil uil-download-alt button__icon"></i>
          </a>
        </div>

        <section className="contact section" id="contact">
          <h2 className="section__title">Contact me</h2>
          <span className="section__subtitle">Get in touch</span>
          <div className="contact__container container grid">
            <div>
              <div className="contact__information">
                <i className="uil uil-phone-alt contact__icon"></i>
                <div>
                  <h3 className="contact__title">Call me</h3>
                  <a className="no_hp" href="https://wa.me/6289602693952">
                    <span className="contatc__subtitle">(+62) 89602693952</span>
                  </a>
                </div>
              </div>
              <div className="contact__information">
                <i className="uil uil-envelope contact__icon"></i>
                <div>
                  <h3 className="contact__title">E-mail</h3>
                  <a className="email" href="https://mail.google.com/mail/u/0/?view=cm&amp;tf=1&amp;fs=1&amp;to=azzamfauzan21@gmail.com">
                    <span className="contatc__subtitle">azzamfauzan21@gmail.com</span>
                  </a>
                </div>
              </div>
              <div className="contact__information">
                <i className="uil uil-map-marker contact__icon"></i>
                <div>
                  <h3 className="contact__title">Location</h3>
                  <span className="contatc__subtitle">Tangerang, Indonesia.</span>
                </div>
              </div>
            </div>
            <form className="contact__form grid" onSubmit={(e) => {
              e.preventDefault();
              const name = e.target.name.value;
              const email = e.target.email.value;
              const subject = e.target.subject.value;
              const desc = e.target.desc.value;
              const body = `Name: ${name}%0AEmail: ${email}%0A%0A${desc}`;
              window.open(`mailto:azzamfauzan21@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`, '_self');
            }}>
              <div className="contact__inputs grid">
                <div className="contact__content">
                  <label className="contact__label">Name</label>
                  <input className="contact__input" type="text" name="name" required />
                </div>
                <div className="contact__content">
                  <label className="contact__label">E-mail</label>
                  <input className="contact__input" type="email" name="email" required />
                </div>
              </div>
              <div className="contact__content">
                <label className="contact__label">Subject</label>
                <input className="contact__input" type="text" name="subject" required />
              </div>
              <div className="contact__content">
                <label className="contact__label">Description</label>
                <textarea className="contact__input" name="desc" cols="0" rows="7" required></textarea>
              </div>
              <div>
                <button type="submit" className="button button--flex" style={{border: 'none', outline: 'none', cursor: 'pointer', fontFamily: 'inherit'}}>
                  Send message
                  <i className="uil uil-message button__icon"></i>
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <a className="scrollup" href="#" id="scroll-up">
        <i className="uil uil-arrow-up scrollup__icon"></i>
      </a>





    </>
  );
}

export default App;
