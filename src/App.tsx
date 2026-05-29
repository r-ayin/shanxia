import { useEffect, useMemo, useRef, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import { ChevronRight, Menu, Pause, Play, RotateCcw, X } from 'lucide-react';
import { gsap } from 'gsap';
import { assetGroups, benefits, faqItems, footerGroups, navItems, siteText } from './content';
import { ExperienceStage } from './components/ExperienceStage';
import { CustomCursor } from './components/CustomCursor';
import { CursorFluidSource } from './components/CursorFluidSource';
import { AnnotationLayer } from './components/AnnotationLayer';

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [dialog, setDialog] = useState<{ title: string; body: string } | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.82,
      touchMultiplier: 1.15,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const headerClass = mobileOpen ? 'site-header menu-open' : 'site-header';
  const openPlaceholder = (title: string, body = '这里预留给你的正式页面、登录流程、结账流程或外部链接。') => {
    setMobileOpen(false);
    setDialog({ title, body });
  };

  return (
    <>
      <CursorFluidSource />
      <CustomCursor />
      <AnnotationLayer />
      <header className={headerClass}>
        <div className="brand-placeholder" aria-hidden="true" />
        <nav className="desktop-nav" aria-label="主导航" data-asset-code="BRAND-002">
          {navItems.map((item) => (
            <a key={item.id} className="magnetic" href={`#${item.id}`} onClick={(event) => {
              event.preventDefault();
              openPlaceholder(item.label);
            }}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="text-button magnetic" type="button" onClick={() => openPlaceholder('登录', '接入账号系统后，这里会进入你的会员登录流程。')}>
            {siteText.signIn}
          </button>
          <a className="pill-button magnetic" href="#subscribe">
            {siteText.subscribe}
          </a>
          <button className="icon-button mobile-only" type="button" onClick={() => setMobileOpen((value) => !value)} aria-label={siteText.menuToggle}>
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <div className={mobileOpen ? 'mobile-menu active' : 'mobile-menu'} data-asset-code="BRAND-002">
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`} onClick={(event) => {
            event.preventDefault();
            openPlaceholder(item.label);
          }}>
            {item.label}
          </a>
        ))}
        <a href="#subscribe" onClick={() => setMobileOpen(false)}>
          {siteText.subscribe}
        </a>
      </div>

      <main id="top">
        <ExperienceStage soundEnabled={soundEnabled} onSoundChange={setSoundEnabled} />
        <SubscriptionSection onPlaceholder={openPlaceholder} />
        <FaqSection />
        <AssetInventorySection />
        <ShareSection onRestart={() => lenisRef.current?.scrollTo(0, { duration: 1.45 })} soundEnabled={soundEnabled} onSoundChange={setSoundEnabled} />
      </main>

      <Footer onPlaceholder={openPlaceholder} />
      <InteractionDialog dialog={dialog} onClose={() => setDialog(null)} />
    </>
  );
}

function SubscriptionSection({ onPlaceholder }: { onPlaceholder: (title: string, body?: string) => void }) {
  return (
    <section id="subscribe" className="advantages-section" data-section-surface="light">
      <div className="advantages-shell">
        <div className="advantages-intro reveal-panel" data-asset-code="BIZ-001">
          <h1>成为你自己作品宇宙的同行者</h1>
          <p>
            这是一个可重新填充的沉浸式档案页：你可以放入自己的文字、图像、声音、视频、地图和会员内容。
          </p>
        </div>

        <div className="benefits-grid" data-asset-code="BIZ-001">
          <h2>可替换的内容权益</h2>
          {benefits.map((benefit, index) => (
            <article className="benefit-row" key={benefit.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
          <div className="offer-card" data-asset-code="BIZ-002">
            <span>年度访问权益，支持试用或预约</span>
            <a className="cta-line magnetic" href="#checkout" onClick={(event) => {
              event.preventDefault();
              onPlaceholder('订阅 - ¥520 / 年', '接入支付系统后，这里会进入你的订阅结账流程。');
            }}>
              订阅 - ¥520 / 年 <ChevronRight size={16} />
            </a>
          </div>
          <div className="offer-card gift" data-asset-code="BIZ-002">
            <span>赠送访问权益给他人</span>
            <a className="cta-line magnetic" href="#gift" onClick={(event) => {
              event.preventDefault();
              onPlaceholder('赠送 - ¥520 / 年', '接入支付系统后，这里会进入你的礼品订阅结账流程。');
            }}>
              赠送 - ¥520 / 年 <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = useState(-1);
  const refs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    refs.current.forEach((node, index) => {
      if (!node) return;
      gsap.to(node, {
        height: open === index ? node.scrollHeight : 0,
        duration: 0.62,
        ease: 'power3.inOut',
      });
    });
  }, [open]);

  return (
    <section className="faq-section" data-asset-code="BIZ-003">
      <div className="faq-shell">
        <h2>常见问题</h2>
        <div className="faq-list">
          {faqItems.map((item, index) => (
            <article className={open === index ? 'faq-item open' : 'faq-item'} key={item.question}>
              <button className="faq-trigger magnetic" type="button" onClick={() => setOpen(open === index ? -1 : index)}>
                <span>{item.question}</span>
                <strong>{open === index ? '收起' : '查看'}</strong>
              </button>
              <div className="faq-answer" ref={(node) => (refs.current[index] = node)}>
                <div>
                  {item.answer.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AssetInventorySection() {
  return (
    <section id="asset-inventory" className="asset-section">
      <div className="asset-shell">
        <div className="asset-heading">
          <p>替换清单</p>
          <h2>当前所有填充元素分组</h2>
          <span>每个可替换元素都有唯一编码；你后续只要引用编码，我就能准确定位并替换。</span>
        </div>
        <div className="asset-groups">
          {assetGroups.map((group) => (
            <article className="asset-group" key={group.id}>
              <div className="asset-group__title">
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>
              <div className="asset-items">
                {group.items.map((item) => (
                  <div className="asset-item" key={item.code}>
                    <div className="asset-item__topline">
                      <span>可替换项</span>
                      <strong>{item.code}</strong>
                    </div>
                    <h4>{item.name}</h4>
                    <p><strong>编码：</strong>{item.code}</p>
                    <p><strong>当前：</strong>{item.current}</p>
                    <p><strong>替换：</strong>{item.replaceWith}</p>
                    <p><strong>规格：</strong>{item.spec}</p>
                    <code>{item.path}</code>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShareSection({
  onRestart,
  soundEnabled,
  onSoundChange,
}: {
  onRestart: () => void;
  soundEnabled: boolean;
  onSoundChange: (value: boolean) => void;
}) {
  return (
    <section className="share-section" data-asset-code="MEDIA-004">
      <p>分享这段体验</p>
      <div className="share-actions">
        <button className="outline-button magnetic" type="button" onClick={onRestart}>
          <RotateCcw size={16} />
          重新开始体验
        </button>
        <button className="outline-button magnetic" type="button" onClick={() => onSoundChange(!soundEnabled)} data-asset-code="MEDIA-001 MEDIA-002 MEDIA-003">
          {soundEnabled ? <Pause size={15} /> : <Play size={15} />}
          {soundEnabled ? siteText.soundOn : siteText.soundOff}
        </button>
      </div>
    </section>
  );
}

function Footer({ onPlaceholder }: { onPlaceholder: (title: string, body?: string) => void }) {
  const groups = useMemo(() => footerGroups, []);

  return (
    <footer className="site-footer">
      <div data-asset-code="LINK-002">
        <a className="award magnetic" href="#awards" onClick={(event) => {
          event.preventDefault();
          onPlaceholder('灵感站点');
        }}>
          灵感站点
        </a>
        <a className="award magnetic" href="#awards" onClick={(event) => {
          event.preventDefault();
          onPlaceholder('视觉收录');
        }}>
          视觉收录
        </a>
        <a className="award magnetic" href="#awards" onClick={(event) => {
          event.preventDefault();
          onPlaceholder('动效案例');
        }}>
          动效案例
        </a>
      </div>
      <div className="footer-grid" data-asset-code="LINK-001">
        {groups.map((group, index) => (
          <nav key={index} aria-label={`页脚链接组 ${index + 1}`}>
            {group.map((item) => (
              <a className="magnetic" href={`#${slug(item)}`} key={item} onClick={(event) => {
                event.preventDefault();
                onPlaceholder(item);
              }}>
                {item}
              </a>
            ))}
          </nav>
        ))}
      </div>
      <p>版权所有 2026</p>
    </footer>
  );
}

function InteractionDialog({
  dialog,
  onClose,
}: {
  dialog: { title: string; body: string } | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!dialog) return;
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  }, [dialog, onClose]);

  return (
    <div className={dialog ? 'interaction-dialog active' : 'interaction-dialog'} aria-hidden={!dialog} onClick={onClose}>
      <div className="interaction-dialog__panel" role="dialog" aria-modal="true" aria-label={dialog?.title || '交互提示'} data-asset-code="BRAND-003" onClick={(event) => event.stopPropagation()}>
        <button className="icon-button magnetic" type="button" aria-label={siteText.closeDialog} onClick={onClose}>
          <X size={18} />
        </button>
        <h2>{dialog?.title}</h2>
        <p>{dialog?.body}</p>
      </div>
    </div>
  );
}

function slug(value: string) {
  return encodeURIComponent(value.trim().toLowerCase().replace(/\s+/g, '-'));
}

export default App;
