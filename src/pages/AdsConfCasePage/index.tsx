import { useEffect, useRef, useState } from 'react';
import {
  CaseBanner,
  CaseCover,
  CaseHeading,
  CaseImage,
  CaseSidebar,
  CaseText,
} from '../../components/CaseStudy';
import { CaseOutroSection } from '../../components/CaseOutroSection';
import { PortfolioReturnButton } from '../../components/PortfolioReturnButton';
import { useReveal } from '../../hooks';
import { publicPath } from '../../utils/publicPath';
import './AdsConfCasePage.css';

const IMAGE_PATH = publicPath('/images/cases/ads-conf');
const PRODUCTION_URL = 'https://marketing.mts.ru/conf/';
const ARCHIVE_URL = 'https://mmetrin.github.io/conf/';

const CASE_SECTIONS = [
  { id: 'brief', title: 'Кратко' },
  { id: 'task', title: 'Задача и сроки' },
  { id: 'concept', title: 'Идея кинозала' },
  { id: 'projector', title: 'Проектор' },
  { id: 'programme', title: 'Программа' },
  { id: 'registration', title: 'Регистрация' },
  { id: 'development', title: 'Моя роль' },
  { id: 'testing', title: 'Загрузка и проверки' },
  { id: 'result', title: 'Результат' },
];

const ProjectLinks = () => (
  <div className="ads-conf-case__links">
    <a className="case-cover__pill" href={ARCHIVE_URL} target="_blank" rel="noreferrer">
      <span>Открыть версию с регистрацией</span>
      <span className="ads-conf-case__link-arrow" aria-hidden>↗</span>
    </a>
    <a className="case-cover__pill" href={PRODUCTION_URL} target="_blank" rel="noreferrer">
      <span>Открыть сайт конференции</span>
      <span className="ads-conf-case__link-arrow" aria-hidden>↗</span>
    </a>
  </div>
);

const ProjectImage = ({ name, alt }: { name: string; alt: string }) => (
  <CaseImage
    src={`${IMAGE_PATH}/${name}.jpg`}
    mobileSrc={`${IMAGE_PATH}/${name}-mobile.jpg`}
    alt={alt}
  />
);

const ProjectVideo = ({ name, caption }: { name: string; caption: string }) => (
  <figure className="ads-conf-case__video" data-reveal>
    <video
      controls
      playsInline
      preload="none"
      poster={`${IMAGE_PATH}/${name}-poster.jpg`}
      width={1440}
      height={900}
      aria-label={caption}
    >
      <source src={publicPath(`/videos/ads-conf/${name}.mp4`)} type="video/mp4" />
      <a href={publicPath(`/videos/ads-conf/${name}.mp4`)}>Открыть запись экрана</a>
    </video>
    <figcaption>{caption}</figcaption>
  </figure>
);

export const AdsConfCasePage = () => {
  const storyRef = useRef<HTMLDivElement>(null);
  const [isDarkShell, setIsDarkShell] = useState(true);
  useReveal();

  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsDarkShell(entry.isIntersecting),
      { rootMargin: '-72px 0px 0px' },
    );
    observer.observe(story);

    return () => observer.disconnect();
  }, []);

  return (
    <article className={`duplicate-applications-case ads-conf-case${isDarkShell ? ' ads-conf-case--dark-shell' : ''}`}>
      <div className="ads-conf-case__story" ref={storyRef}>
        <div className="duplicate-applications-case__hero">
          <div className="duplicate-applications-case__hero-bg" aria-hidden />
          <div className="duplicate-applications-case__cover">
            <CaseCover
              title="Сайт конференции МТС Ads"
              projectHref={PRODUCTION_URL}
              projectLabel="marketing.mts.ru/conf"
              backgroundSrc={`${IMAGE_PATH}/projector.webp`}
              mobileBackgroundSrc={`${IMAGE_PATH}/projector.webp`}
              stats={[
                { text: 'Команда подготовила сайт примерно за две недели' },
                { text: 'Перенесли визуальный стиль конференции в интерактивный спецпроект' },
              ]}
            />
          </div>
        </div>

        <div className="case-study-layout">
          <CaseSidebar items={CASE_SECTIONS} />
          <div className="case-study-content">
            <CaseHeading id="brief">Кратко</CaseHeading>
            <CaseText>
              <p>
                МТС Ads — единое решение для продвижения бизнеса любого масштаба, от небольших
                агентств до крупных брендов. Оно объединяет платформы для самостоятельного запуска
                рекламы и полное сопровождение кампаний.
              </p>
              <p>
                Для флагманской конференции МТС Ads в кинотеатре «Художественный» мы придумали
                концепцию сайта в стиле кинозала. Идею проектора, который ведёт зрителя
                по странице, предложил наш лид. Я перенесла эту идею в вёрстку.
              </p>
              <p>
                Лучше всего это видно на самом сайте. Пролистайте страницу и посмотрите, как луч
                проектора по очереди подсвечивает выступления и оживляет простые блоки программы.
              </p>
              <ProjectLinks />
            </CaseText>
            <CaseBanner>
              Регистрация уже закрыта. В архиве сохранилась версия сайта с формой участия.
            </CaseBanner>

            <CaseHeading id="task">Задача и сроки</CaseHeading>
            <CaseText>
              <p>
                Примерно за две недели нужно было запустить сайт с программой, спикерами
                и регистрацией. Я впервые разрабатывала key visual для спецпроекта такого масштаба
                в роли исполнителя.
              </p>
            </CaseText>

            <CaseHeading id="concept">Тёмный экран как вход в кинозал</CaseHeading>
            <CaseText>
              <p>
                Когда мы согласовали концепцию, я вместе с командой разработала key visual
                сайта. Тёмный зал и луч проектора продолжали визуальный стиль конференции.
              </p>
            </CaseText>
            <ProjectImage
              name="hero"
              alt="Проектор и луч света на первом экране сайта конференции МТС Ads"
            />

            <CaseHeading id="projector">Проектор, который ведёт по странице</CaseHeading>
            <CaseText>
              <p>
                Я связала движение света с прокруткой. Проектор остаётся в кадре,
                пока зритель переходит от первого экрана к программе.
              </p>
            </CaseText>
            <ProjectVideo
              name="projector"
              caption="Проектор ведёт от первого экрана к программе."
            />

            <CaseHeading id="programme">Программа в свете проектора</CaseHeading>
            <CaseText>
              <p>
                При прокрутке луч выделяет время, тему и спикера текущего выступления.
                Соседние блоки остаются в полутени.
              </p>
            </CaseText>
            <ProjectVideo
              name="programme"
              caption="Луч подсвечивает выступления по очереди."
            />

            <CaseHeading id="registration">Регистрация</CaseHeading>
            <CaseText>
              <p>
                Я участвовала в настройке регистрации и прорабатывала поля формы, проверку данных
                и сообщения об ошибках. Плотно работала с DevOps‑инженером, чтобы сбор и обработка
                данных соответствовали требованиям информационной безопасности.
              </p>
            </CaseText>
            <ProjectImage
              name="registration"
              alt="Форма регистрации на конференцию в архивной версии сайта"
            />

            <CaseHeading id="development">От макета к прототипу</CaseHeading>
            <CaseText>
              <p>
                Я программист по образованию и сама предложила собирать прототипы в коде.
                Вайбкодинг помогал быстро пробовать разные решения с Node.js и Three.js,
                в том числе эффекты с частицами. Движение и реакцию на прокрутку сложно
                передать в макете Figma, поэтому обсуждали эффекты прямо в браузере.
              </p>
            </CaseText>

            <CaseHeading id="testing">Сначала информация, потом эффекты</CaseHeading>
            <CaseText>
              <p>
                Я сама настраивала порядок загрузки. При слабом
                интернете важно было показать дату, место и программу до загрузки анимаций.
                Отдельно проверяли мобильную версию и отправку формы.
              </p>
            </CaseText>

            <CaseHeading id="result">Результат</CaseHeading>
            <CaseText>
              <p>
                К конференции выпустили сайт, где проектор связывал первый экран с программой,
                а участники могли зарегистрироваться прямо на странице.
              </p>
              <ProjectLinks />
            </CaseText>
          </div>
        </div>
      </div>

      <div className="ads-conf-case__outro">
        <CaseOutroSection />
      </div>
      <PortfolioReturnButton visibleAfterPx={2000} />
    </article>
  );
};
