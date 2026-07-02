"use client";

import { useEffect, useState } from "react";
import { toPublicPath } from "../lib/routes";

function SlideCaption({ text, index }) {
  const blocks = String(text || "").split(/\n\s*\n/).filter(Boolean);

  return (
    <div className={`caption caption-${index + 1}`}>
      {blocks.map((block, blockIndex) => {
        const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
        const isList = lines.length > 0 && lines.every((line) => /^-\s+/.test(line));

        if (isList) {
          return (
            <ul className="caption-list" key={blockIndex}>
              {lines.map((line, lineIndex) => (
                <li key={lineIndex}>{line.replace(/^-\s+/, "")}</li>
              ))}
            </ul>
          );
        }

        return <p key={blockIndex}>{lines.join("\n")}</p>;
      })}
    </div>
  );
}

export default function HomeContent({ content, services }) {
  const slides = content.slides || [];
  const industries = content.industries || [];
  const [activeSlide, setActiveSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  useEffect(() => {
    if (carouselPaused || slides.length < 2) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [carouselPaused, slides.length]);

  const showPreviousSlide = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <div className="wrapper">
      <div
        id="carousel-example-generic"
        className="carousel slide"
        aria-label="Prime Design highlights"
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
        onFocus={() => setCarouselPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setCarouselPaused(false);
        }}
      >
        <div className="carousel-inner" role="listbox">
          {slides.map((slide, index) => (
            <div
              className={`item${index === activeSlide ? " active" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              aria-hidden={index !== activeSlide}
              key={`${slide.image_url}-${index}`}
            >
              <SlideCaption text={slide.caption} index={index} />
              <img src={slide.image_url} alt={`Prime Design slide ${index + 1}`} width="100%" height="100%" />
            </div>
          ))}
        </div>
        <button
          type="button"
          className="left carousel-control"
          aria-label="Previous slide"
          onClick={showPreviousSlide}
          disabled={slides.length < 2}
        >
          <span className="control-left left-arrow" aria-hidden="true">
            <img src="/assets/images/left-arrow.png" width="40" height="60" className="arrow arrow-left" alt="" />
          </span>
        </button>
        <button
          type="button"
          className="right carousel-control"
          aria-label="Next slide"
          onClick={showNextSlide}
          disabled={slides.length < 2}
        >
          <span className="control-right right-arrow" aria-hidden="true">
            <img src="/assets/images/right-arrow.png" width="40" height="60" className="arrow arrow-right" alt="" />
          </span>
        </button>
        <ol className="carousel-indicators">
          {slides.map((_, index) => (
            <li
              key={index}
              className={`pointer${index === activeSlide ? " active" : ""}`}
            >
              <button
                type="button"
                aria-label={`Show slide ${index + 1}`}
                aria-current={index === activeSlide ? "true" : undefined}
                onClick={() => setActiveSlide(index)}
              />
            </li>
          ))}
        </ol>
      </div>

      <div className="wrap container-fluid">
        <div className="service-content">
          <div className="promotionContent container-fluid">
            <div className="row">
              <div className="container-fluid content-divition">
                <h3 className="text-center promotionTitle">{content.promotion_title}</h3>
                <p className="text-center promotionSentence">{content.promotion_paragraph_1}</p>
                <p className="text-center promotionSentence">{content.promotion_paragraph_2}</p>
              </div>
            </div>
          </div>

          <div className="protfolio row">
            <div className="col-md-10 col-md-offset-1">
              <div className="row">
                {industries.map((industry, index) => (
                  <div
                    className={`col-xs-12 col-sm-5 col-md-3 col-lg-3 protfolioSection section-${index + 1}`}
                    key={`${industry.title}-${index}`}
                  >
                    <div className="container-fluid protfolioSectionContainer">
                      <div className="row">
                        <div className="img-container">
                          <img src={industry.image_url} alt={industry.title} className="img-responsive" />
                        </div>
                        <h4 className="text-center protfolioTitle">{industry.title}</h4>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="services container-fluid">
            <h4 className="text-center serviceTitle">{content.services_heading}</h4>
            <br />
            {services.map((service, index) => (
              <div className="col-lg-6 col-md-6 col-sm-6 col-xs-12 servicesSection" key={service.id || service.slug}>
                <div className={`container-fluid service-container dynamic-service-${index + 1}`}>
                  <div className="col-md-4 col-sm-12 col-xs-12">
                    <div className="row service-img">
                      <a href={toPublicPath(service.slug)}>
                        <img src={service.image_url} alt={service.title} className="img-responsive" />
                      </a>
                    </div>
                  </div>
                  <div className="col-md-8 col-sm-12 col-xs-12">
                    <div className="row serviceContent">
                      <a href={toPublicPath(service.slug)}><h4 className="service-title">{service.title}</h4></a>
                      <p className="service-desc">{service.summary}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
