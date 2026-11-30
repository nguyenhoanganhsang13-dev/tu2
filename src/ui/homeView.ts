import { escapeHtml } from '../logic/exporter';
import { getCarouselNeighbors } from '../logic/router';
import heroSvg from '../assets/slides/hero.svg?raw';
import themesSvg from '../assets/slides/themes.svg?raw';
import networkSvg from '../assets/slides/network.svg?raw';

interface UedCarouselSlide {
  id: string;
  kind: 'photo' | 'stem-graphic' | 'animated';
  svg?: string;
  imageUrl?: string;
  alt: string;
  caption: string;
  ctaLabel: string;
  targetSection: string | null;
}

export const UED_CAROUSEL_SLIDES: ReadonlyArray<UedCarouselSlide> = [
  {
    id: 'slide-campus',
    kind: 'animated',
    svg: heroSvg,
    alt: 'Mạng lưới Cơ hội Giáo dục STEM Tiểu học: 6 môn học nối với nhau qua STEM và 3 chủ đề Hệ sinh thái, Cân thăng bằng, Tưới cây tự động',
    caption: 'Cổng thông tin Học phần Sư phạm & Nghiên cứu Chương trình Tiểu học',
    ctaLabel: 'Truy cập vào bài làm Đề 16',
    targetSection: null,
  },
  {
    id: 'slide-pond',
    kind: 'animated',
    svg: themesSvg,
    alt: '3 chủ đề STEM: Hệ sinh thái, Cân thăng bằng, Tưới cây tự động',
    caption: '3 Chủ đề STEM tích hợp kèm mô hình 3D trực quan cho học sinh Tiểu học',
    ctaLabel: 'Xem 3 Chủ đề STEM & 3D',
    targetSection: 'sec-themes',
  },
  {
    id: 'slide-stem-preview',
    kind: 'stem-graphic',
    alt: 'Đồ họa mạng lưới cơ hội STEM 6 môn Tiểu học',
    caption: 'Kiểm chứng 22 gợi ý AI theo Bộ 3 tiêu chí STEM & Thông tư 32/2018',
    ctaLabel: 'Vào Dashboard Phân tích Đề 16',
    targetSection: 'sec-analysis',
  },
  {
    id: 'slide-globe',
    kind: 'animated',
    svg: networkSvg,
    alt: 'Mạng lưới 30 yêu cầu cần đạt của 6 môn học Tiểu học',
    caption: 'Đề 16: Mạng lưới Cơ hội Giáo dục STEM từ 30 YCCĐ cấp Tiểu học',
    ctaLabel: 'Mở Mạng lưới Cơ hội STEM',
    targetSection: 'sec-network',
  },
];

function renderStemGraphicPanel(isCenter: boolean): string {
  return `
    <div class="ued-stem-graphic-slide ${isCenter ? 'is-center-graphic' : ''}">
      <svg viewBox="0 0 420 220" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="uedSlideGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#12477D" />
            <stop offset="100%" stop-color="#1C7293" />
          </linearGradient>
        </defs>
        <rect width="420" height="220" fill="url(#uedSlideGrad)" />
        <g stroke="rgba(255,255,255,0.38)" stroke-width="2.2" fill="none">
          <path d="M90 78 Q150 42 210 72" />
          <path d="M210 72 Q270 46 330 82" />
          <path d="M90 78 Q150 132 210 136" />
          <path d="M210 136 Q280 130 330 82" />
          <path d="M210 72 L210 136" />
        </g>
        <circle cx="90" cy="78" r="24" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="90" y="82" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="700">Toán</text>
        <circle cx="210" cy="72" r="28" fill="#16A34A" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="210" y="76" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">Khoa học</text>
        <circle cx="330" cy="82" r="28" fill="#EA580C" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="330" y="86" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="700">Công nghệ</text>
        <circle cx="210" cy="136" r="25" fill="#7C3AED" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="210" y="140" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">Tin học</text>
        <text x="210" y="26" text-anchor="middle" fill="#FDE68A" font-size="12" font-weight="700">
          ĐỀ 16 • MẠNG LƯỚI CƠ HỘI STEM TIỂU HỌC
        </text>
      </svg>
    </div>
  `;
}

function renderPanelVisual(slide: UedCarouselSlide, isCenter: boolean): string {
  if (!isCenter) {
    return '<div class="ued-panel-img ued-side-plain" aria-hidden="true"></div>';
  }
  if (slide.kind === 'stem-graphic') {
    return renderStemGraphicPanel(isCenter);
  }
  if (slide.kind === 'animated' && slide.svg) {
    return `<div class="ued-panel-img ued-anim-slide" role="img" aria-label="${escapeHtml(slide.alt)}">${slide.svg}</div>`;
  }
  return `<img src="${escapeHtml(slide.imageUrl ?? '')}" alt="${escapeHtml(slide.alt)}" class="ued-panel-img ${slide.id !== 'slide-campus' && isCenter ? 'is-boosted-photo' : ''}" />`;
}

export function renderHomeView(params: {
  container: HTMLElement;
  activeSlide: number;
  onSetSlide: (index: number) => void;
  onEnterAssignment: (sectionId: string | null) => void;
  onOpen3DModal: (hash: string) => void;
}): void {
  const { container, activeSlide, onSetSlide, onEnterAssignment, onOpen3DModal } = params;

  const { prev, current, next } = getCarouselNeighbors(
    activeSlide,
    UED_CAROUSEL_SLIDES.length,
  );
  const prevSlide = UED_CAROUSEL_SLIDES[prev];
  const currSlide = UED_CAROUSEL_SLIDES[current];
  const nextSlide = UED_CAROUSEL_SLIDES[next];

  const dotsHtml = UED_CAROUSEL_SLIDES.map(
    (s, idx) => `
      <button
        type="button"
        class="ued-dot ${idx === current ? 'is-active' : ''}"
        data-slide-dot="${idx}"
        aria-label="Chuyển tới ảnh ${idx + 1}: ${escapeHtml(s.caption)}"
        aria-current="${idx === current ? 'true' : 'false'}"
      ></button>`,
  ).join('');

  container.innerHTML = `
    <div class="ued-top-bar-strip" aria-hidden="true"></div>

    <header class="ued-header">
      <div class="ued-container ued-header-inner">
        <a href="#trang-chu" class="ued-brand" id="ued-brand-home">
          <img
            src="./images/ued-logo.png"
            alt="Biểu trưng Trường Đại học Sư phạm - Đại học Đà Nẵng"
            class="ued-seal"
            width="44"
            height="44"
          />
          <span class="ued-brand-lines">
            <span class="ued-brand-parent">ĐẠI HỌC ĐÀ NẴNG</span>
            <span class="ued-brand-school">TRƯỜNG ĐẠI HỌC SƯ PHẠM</span>
          </span>
        </a>
      </div>
    </header>

    <section class="ued-hero-carousel" aria-label="Trình chiếu hình ảnh UED và sản phẩm Đề 16">
      <div class="ued-carousel-stage">
        <div class="ued-panel ued-panel-side ued-panel-left">
          ${renderPanelVisual(prevSlide, false)}
          <div class="ued-side-veil" aria-hidden="true"></div>
          <button
            type="button"
            id="ued-carousel-prev"
            class="ued-arrow-btn ued-arrow-prev"
            aria-label="Ảnh trước"
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        </div>

        <div class="ued-panel ued-panel-center">
          ${renderPanelVisual(currSlide, true)}
          <div class="ued-center-scrim">
            <div class="ued-center-overlay-bar">
              <p class="ued-slide-caption">${escapeHtml(currSlide.caption)}</p>
              <button
                type="button"
                class="ued-hero-cta"
                data-enter-section="${currSlide.targetSection ?? 'top'}"
              >
                ${escapeHtml(currSlide.ctaLabel)}
              </button>
            </div>
            <div class="ued-dots-row" role="tablist" aria-label="Chọn trang trình chiếu">
              ${dotsHtml}
            </div>
          </div>
        </div>

        <div class="ued-panel ued-panel-side ued-panel-right">
          ${renderPanelVisual(nextSlide, false)}
          <div class="ued-side-veil" aria-hidden="true"></div>
          <button
            type="button"
            id="ued-carousel-next"
            class="ued-arrow-btn ued-arrow-next"
            aria-label="Ảnh tiếp theo"
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>

    <section class="ued-portal-band" aria-label="Cổng truy cập bài thực hành Đề 16">
      <div class="ued-container">
        <article class="ued-spotlight-card">
          <div class="ued-spotlight-main">
            <span class="ued-spotlight-tag">
              Học phần Phân tích &amp; Phát triển Chương trình Tiểu học • Đề 16
            </span>
            <h1>Mạng lưới Cơ hội Giáo dục STEM trong Chương trình Tiểu học</h1>
            <p class="ued-spotlight-desc">
              Từ <b>30 yêu cầu cần đạt</b> của <b>6 môn học</b> Tiểu học, bài làm tìm ra
              <b>16 cách kết nối</b> các môn với nhau và xây dựng <b>3 bài học STEM</b>, mỗi bài
              có một mô hình 3D để xem trực tiếp.
            </p>
          </div>

          <div class="ued-spotlight-actions">
            <button
              type="button"
              id="btn-enter-de16"
              class="ued-btn-primary"
              data-enter-section="top"
            >
              <strong>Truy cập vào bài làm Đề 16</strong>
              <small>Xem toàn bộ bài làm: chủ đề STEM, bản đồ kết nối và số liệu</small>
            </button>
            <button
              type="button"
              class="ued-btn-gold"
              data-home-open-3d="#he-sinh-thai"
            >
              <strong>Mở Phòng triển lãm 3D</strong>
              <small>Xem tương tác 3 mô hình: Hệ sinh thái, Cân thăng bằng, Tưới cây tự động</small>
            </button>
          </div>
        </article>

        <div class="ued-module-grid" aria-label="Lối tắt các phần trong Đề 16">
          <button type="button" class="ued-module-card" data-enter-section="sec-themes">
            <span class="ued-mod-icon" aria-hidden="true">🧩</span>
            <strong>3 chủ đề STEM</strong>
            <small>Hệ sinh thái, Cân thăng bằng, Tưới cây tự động</small>
          </button>

          <button type="button" class="ued-module-card" data-home-open-3d="#he-sinh-thai">
            <span class="ued-mod-icon" aria-hidden="true">🧊</span>
            <strong>Mô hình 3D</strong>
            <small>Xoay, phóng to từng mô hình ngay trên trang</small>
          </button>

          <button type="button" class="ued-module-card" data-enter-section="sec-network">
            <span class="ued-mod-icon" aria-hidden="true">🕸️</span>
            <strong>Bản đồ kết nối</strong>
            <small>Các môn học liên kết với nhau thế nào</small>
          </button>

          <button type="button" class="ued-module-card" data-enter-section="sec-analysis">
            <span class="ued-mod-icon" aria-hidden="true">📊</span>
            <strong>Số liệu</strong>
            <small>Biểu đồ và bảng theo môn, theo lớp</small>
          </button>
        </div>
      </div>
    </section>

    <footer id="ued-home-footer" class="ued-footer">
      <div class="ued-container ued-footer-inner">
        <div class="ued-footer-brand">
          <img
            src="./images/ued-logo.png"
            alt="Logo UED"
            width="40"
            height="40"
            class="ued-seal"
          />
          <div>
            <strong>TRƯỜNG ĐẠI HỌC SƯ PHẠM — ĐẠI HỌC ĐÀ NẴNG</strong>
            <p>459 Tôn Đức Thắng, Hòa Khánh Nam, Liên Chiểu, TP. Đà Nẵng • Sản phẩm học phần Đề 16</p>
          </div>
        </div>
        <div class="ued-footer-actions">
          <button type="button" class="ued-footer-btn" data-enter-section="top">
            Vào bài Đề 16
          </button>
          <button type="button" class="ued-footer-btn is-outline" data-home-open-3d="#he-sinh-thai">
            Xem 3 mô hình 3D
          </button>
        </div>
      </div>
    </footer>
  `;

  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  container.querySelectorAll<SVGSVGElement>('.ued-anim-slide svg').forEach((svg) => {
    const isSide = svg.closest('.ued-panel-side') !== null;
    if (reduceMotion || isSide) svg.pauseAnimations();
  });

  container.querySelector('#ued-brand-home')?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  container.querySelector('#ued-carousel-prev')?.addEventListener('click', () => {
    onSetSlide(prev);
  });

  container.querySelector('#ued-carousel-next')?.addEventListener('click', () => {
    onSetSlide(next);
  });

  container.querySelectorAll<HTMLButtonElement>('[data-slide-dot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.slideDot);
      if (!Number.isNaN(idx)) onSetSlide(idx);
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-enter-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.enterSection;
      onEnterAssignment(!target || target === 'top' ? null : target);
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-home-open-3d]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hash = btn.dataset.homeOpen3d || '#he-sinh-thai';
      onOpen3DModal(hash);
    });
  });
}
