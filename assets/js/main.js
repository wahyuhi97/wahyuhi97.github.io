/**
* Diadaptasi dari Template MyResume - v4.7.0 (BootstrapMade)
* Disesuaikan untuk CV Online Wahyu Hidayat
*/
(function() {
  "use strict";

  const select = (el, all = false) => {
    el = el.trim();
    if (all) {
      return [...document.querySelectorAll(el)];
    } else {
      return document.querySelector(el);
    }
  };

  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all);
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener));
      } else {
        selectEl.addEventListener(type, listener);
      }
    }
  };

  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener);
  };

  /**
   * Status aktif menu navigasi saat scroll
   */
  let navbarlinks = select('#navbar .scrollto', true);
  const navbarlinksActive = () => {
    let position = window.scrollY + 200;
    navbarlinks.forEach(navbarlink => {
      if (!navbarlink.hash) return;
      let section = select(navbarlink.hash);
      if (!section) return;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navbarlink.classList.add('active');
      } else {
        navbarlink.classList.remove('active');
      }
    });
  };
  window.addEventListener('load', navbarlinksActive);
  onscroll(document, navbarlinksActive);

  /**
   * Smooth scroll ke elemen tujuan
   */
  const scrollto = (el) => {
    let elementPos = select(el).offsetTop;
    window.scrollTo({
      top: elementPos,
      behavior: 'smooth'
    });
  };

  /**
   * Tombol kembali ke atas
   */
  let backtotop = select('.back-to-top');
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active');
      } else {
        backtotop.classList.remove('active');
      }
    };
    window.addEventListener('load', toggleBacktotop);
    onscroll(document, toggleBacktotop);
  }

  /**
   * Toggle menu navigasi mobile
   */
  on('click', '.mobile-nav-toggle', function() {
    select('body').classList.toggle('mobile-nav-active');
    this.classList.toggle('bi-list');
    this.classList.toggle('bi-x');
  });

  /**
   * Navigasi smooth scroll pada klik tautan .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault();

      let body = select('body');
      if (body.classList.contains('mobile-nav-active')) {
        body.classList.remove('mobile-nav-active');
        let navbarToggle = select('.mobile-nav-toggle');
        navbarToggle.classList.toggle('bi-list');
        navbarToggle.classList.toggle('bi-x');
      }
      scrollto(this.hash);
    }
  }, true);

  /**
   * Scroll otomatis saat halaman dibuka dengan hash URL
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash);
      }
    }
  });

  /**
   * Preloader
   */
  let preloader = select('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Efek ketik pada bagian Hero
   */
  const typed = select('.typed');
  if (typed) {
    let typed_strings = typed.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',').map(s => s.trim());
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 85,
      backSpeed: 45,
      backDelay: 2000
    });
  }

  /**
   * Filter & Galeri Multi-Foto Portofolio
   */
  const portfolioData = {
    'field-agronomist': {
      title: 'Field Agronomist',
      category: 'Pengalaman Kerja',
      isMagang: false,
      meta: 'PT. Syngenta Seed Indonesia • Desember 2023 – November 2025',
      photos: [
        {
          src: 'assets/img/portfolio/field-agronomist-1.jpg',
          caption: 'Sosialisasi persiapan lahan sebelum tanam jagung bersama petani di lapangan.'
        },
        {
          src: 'assets/img/portfolio/field-agronomist-2.jpg',
          caption: 'Pendampingan teknis pemupukan tepat jenis, dosis, dan waktu pada tanaman jagung.'
        },
        {
          src: 'assets/img/portfolio/field-agronomist-3.jpg',
          caption: 'Edukasi prinsip detasseling bersama petani di area lahan produksi jagung.'
        },
        {
          src: 'assets/img/portfolio/field-agronomist-4.jpg',
          caption: 'Pertemuan dan diskusi kelompok tani mengenai olah tanah serta persiapan lahan.'
        },
        {
          src: 'assets/img/portfolio/field-agronomist-5.jpg',
          caption: 'Pemaparan materi budidaya dalam kegiatan pertemuan petani (Better Life Farming).'
        }
      ]
    },
    'field-quality-inspector': {
      title: 'Field Quality Inspector',
      category: 'Pengalaman Kerja',
      isMagang: false,
      meta: 'PT. Syngenta Seed Indonesia • Maret 2023 – November 2023',
      photos: [
        {
          src: 'assets/img/portfolio/field-quality-inspector-1.jpg',
          caption: 'Pengarahan kriteria tanaman rouging kepada pekerja lapangan sesuai standar.'
        },
        {
          src: 'assets/img/portfolio/field-quality-inspector-2.jpg',
          caption: 'Penjelasan standar dan prinsip detasseling di gubuk lahan produksi.'
        },
        {
          src: 'assets/img/portfolio/field-quality-inspector-3.jpg',
          caption: 'Pemantauan dan inspeksi langsung kondisi tanaman di lahan produksi jagung.'
        },
        {
          src: 'assets/img/portfolio/field-quality-inspector-4.jpg',
          caption: 'Koordinasi dan pemaparan evaluasi lapangan bersama kelompok petani.'
        }
      ]
    },
    'ip2tp-genteng': {
      title: 'IP2TP Genteng / BALITKABI Banyuwangi',
      category: 'Magang',
      isMagang: true,
      meta: 'Petugas Lapang (Internship) • Oktober 2020 – Februari 2021',
      photos: [
        {
          src: 'assets/img/portfolio/ip2tp-genteng-1.jpg',
          caption: 'Kegiatan lapangan di hamparan petak budidaya dan percobaan tanaman.'
        },
        {
          src: 'assets/img/portfolio/ip2tp-genteng-2.jpg',
          caption: 'Pemeliharaan serta penyemprotan tanaman budidaya di lahan percobaan.'
        },
        {
          src: 'assets/img/portfolio/ip2tp-genteng-3.jpg',
          caption: 'Persiapan dan pengelolaan lahan percobaan bersama tim lapangan.'
        },
        {
          src: 'assets/img/portfolio/ip2tp-genteng-4.jpg',
          caption: 'Pengamatan dan penandaan petak tanaman budidaya di lapangan.'
        }
      ]
    },
    'agro-duasatu': {
      title: 'PT. Agro Duasatu Gemilang Malang',
      category: 'Magang',
      isMagang: true,
      meta: 'Petugas Kebun Hidroponik (Internship) • Februari 2019 – April 2019',
      photos: [
        {
          src: 'assets/img/portfolio/agro-duasatu-1.jpg',
          caption: 'Instalasi budidaya sayuran hidroponik sistem pipa NFT.'
        },
        {
          src: 'assets/img/portfolio/agro-duasatu-2.jpg',
          caption: 'Pengamatan varietas selada hidroponik (REX) sesuai jadwal tanam dan panen.'
        },
        {
          src: 'assets/img/portfolio/agro-duasatu-3.jpg',
          caption: 'Pemeliharaan bibit sayuran pada instalasi hidroponik.'
        },
        {
          src: 'assets/img/portfolio/agro-duasatu-4.jpg',
          caption: 'Pemantauan tanaman buah (tin) di dalam area greenhouse.'
        },
        {
          src: 'assets/img/portfolio/agro-duasatu-5.jpg',
          caption: 'Kegiatan perbanyakan tanaman dengan teknik cangkok di dalam greenhouse.'
        }
      ]
    }
  };

  // Filter kategori portofolio
  const filterBtns = select('.portfolio .filter-btn', true);
  const portfolioCols = select('.portfolio .portfolio-col', true);
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      portfolioCols.forEach(col => {
        const cat = col.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          col.classList.remove('is-hidden');
        } else {
          col.classList.add('is-hidden');
        }
      });

      if (typeof AOS !== 'undefined') {
        AOS.refresh();
      }
    });
  });

  // Modal galeri multi-foto
  const modalEl = select('#portfolioModal');
  if (modalEl && typeof bootstrap !== 'undefined') {
    const galleryModal = new bootstrap.Modal(modalEl);
    const titleEl = select('#portfolioModalTitle');
    const categoryEl = select('#portfolioModalCategory');
    const metaEl = select('#portfolioModalMeta');
    const mainImgEl = select('#galleryMainImg');
    const captionEl = select('#galleryCaption');
    const counterEl = select('#galleryCounter');
    const thumbsEl = select('#galleryThumbs');
    const prevBtn = select('#galleryPrev');
    const nextBtn = select('#galleryNext');

    let currentPhotos = [];
    let currentIndex = 0;

    const showPhoto = (index) => {
      if (!currentPhotos.length) return;
      currentIndex = (index + currentPhotos.length) % currentPhotos.length;
      const item = currentPhotos[currentIndex];
      mainImgEl.alt = item.caption;
      if (mainImgEl.getAttribute('src') === item.src) {
        mainImgEl.style.opacity = '1';
      } else {
        mainImgEl.style.opacity = '0.35';
        mainImgEl.onload = () => {
          mainImgEl.style.opacity = '1';
        };
        mainImgEl.src = item.src;
        if (mainImgEl.complete) {
          mainImgEl.style.opacity = '1';
        }
      }
      captionEl.textContent = item.caption;
      counterEl.textContent = `${currentIndex + 1} / ${currentPhotos.length}`;

      const thumbBtns = thumbsEl.querySelectorAll('.gallery-thumb-btn');
      thumbBtns.forEach((btn, i) => {
        btn.classList.toggle('active', i === currentIndex);
        if (i === currentIndex) {
          btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
    };

    const openPortfolio = (id) => {
      const data = portfolioData[id];
      if (!data) return;

      titleEl.textContent = data.title;
      categoryEl.textContent = data.category;
      categoryEl.classList.toggle('category-magang', data.isMagang);
      metaEl.textContent = data.meta;
      currentPhotos = data.photos;

      thumbsEl.innerHTML = '';
      data.photos.forEach((photo, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'gallery-thumb-btn';
        btn.setAttribute('aria-label', `Lihat foto ${idx + 1}`);
        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = photo.caption;
        btn.appendChild(img);
        btn.addEventListener('click', () => showPhoto(idx));
        thumbsEl.appendChild(btn);
      });

      showPhoto(0);
      galleryModal.show();
    };

    select('.portfolio-card', true).forEach(card => {
      const id = card.getAttribute('data-portfolio-id');
      card.addEventListener('click', () => openPortfolio(id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPortfolio(id);
        }
      });
    });

    prevBtn.addEventListener('click', () => showPhoto(currentIndex - 1));
    nextBtn.addEventListener('click', () => showPhoto(currentIndex + 1));

    // Navigasi keyboard kiri / kanan saat modal terbuka
    document.addEventListener('keydown', (e) => {
      if (!modalEl.classList.contains('show')) return;
      if (e.key === 'ArrowLeft') showPhoto(currentIndex - 1);
      if (e.key === 'ArrowRight') showPhoto(currentIndex + 1);
    });

    // Navigasi geser (swipe) pada layar sentuh
    const galleryStage = select('.gallery-stage');
    if (galleryStage) {
      let touchStartX = 0;
      galleryStage.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      galleryStage.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
          showPhoto(diff < 0 ? currentIndex + 1 : currentIndex - 1);
        }
      }, { passive: true });
    }
  }

  /**
   * Inisialisasi tahun otomatis pada footer
   */
  const tahunEl = select('#tahun');
  if (tahunEl) {
    tahunEl.textContent = new Date().getFullYear();
  }

  /**
   * Animasi saat scroll (AOS)
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 900,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  });

})();
