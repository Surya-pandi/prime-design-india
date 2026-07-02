import { getGallery } from "../lib/site-data";

function Copyright({ variant }) {
  if (variant === "home") {
    return (
      <span className="copyright pull-left">
        Copyright &copy; 2015 -- Prime Design India Enterprises -- All Right Reserved
      </span>
    );
  }

  return (
    <>
      <span className="copyright pull-left">Copyright &copy; 2015 Prime Designs All Right Reserved</span>
      {variant === "gallery" ? (
        <span className="developer pull-right">
          <b>&lsaquo;/&rsaquo;</b> by <a href="https://www.snishanth.in">Sam </a>
        </span>
      ) : null}
    </>
  );
}

export default async function Footer({ variant = "standard" }) {
  const gallery = (await getGallery()).slice(0, 9);
  return (
    <div className="container-fluid footer">
      <div className="row footerBlock">
        <div className="container">
          <div className="row">
            <div className="row footer">
              <div className="column-1 col-md-3 col-sm-6 col-xs-12">
                <div className="row">
                  <div className="container-fluid">
                    <div className="col-xs-12 col-md-12">
                      <img
                        className="img-responsive"
                        src="/assets/images/logo-vector-grey.png"
                        width="147px"
                        height="83px"
                        alt="Prime Design"
                      />
                    </div>
                  </div>
                  <div className="container-fluid">
                    <ul className="footer-navigation list-unstyled list-group">
                      <li className="list-group-item">
                        <a href="/">
                          <span className="footer-arrow">&rsaquo;</span>&nbsp;&nbsp;Home
                        </a>
                      </li>
                      <li className="list-group-item">
                        <a href="/about">
                          <span className="footer-arrow">&rsaquo;</span>&nbsp;&nbsp;About Us
                        </a>
                      </li>
                      <li className="list-group-item">
                        <a href="/services.html">
                          <span className="footer-arrow">&rsaquo;</span>&nbsp;&nbsp;Services
                        </a>
                      </li>
                      <li className="list-group-item">
                        <a href="/customers">
                          <span className="footer-arrow">&rsaquo;</span>&nbsp;&nbsp;Customers
                        </a>
                      </li>
                      <li className="list-group-item">
                        <a href="/contact">
                          <span className="footer-arrow">&rsaquo;</span>&nbsp;&nbsp;Contact Us
                        </a>
                      </li>
                      <li className="list-group-item">
                        <a href="/apply">
                          <span className="footer-arrow">&rsaquo;</span>&nbsp;&nbsp;Apply Now
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="column-1 col-md-3 col-sm-6 col-xs-12">
                <h4 className="footer-title"><a href="/gallery">Gallery</a></h4>
                <div className="gallery-content container-fluid">
                  <div className="row">
                    <ul className="gallery-container">
                      {gallery.map((item) => (
                        <li className="col-md-4 col-xs-4" key={item.id || item.image_url}>
                          <img className="img thumbnail" src={item.image_url} width="100%" height="100" alt={item.alt_text || item.title || ""} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="column-1 col-md-3 col-sm-6 col-xs-12 getintouch">
                <h4 className="footer-title">Get in touch</h4>
                <form className="footer-form" action="/api/contact" method="post">
                  <input
                    className="form-control"
                    type="text"
                    name="name"
                    placeholder="Name"
                    suppressHydrationWarning
                  />
                  <br />
                  <input
                    className="form-control"
                    type="email"
                    name="email"
                    placeholder="E-mail"
                    suppressHydrationWarning
                  />
                  <br />
                  <textarea
                    className="form-control"
                    name="message"
                    placeholder="Message"
                    suppressHydrationWarning
                  />
                  <br />
                  <button type="submit" className="btn submit-btn" suppressHydrationWarning>
                    Send Message
                  </button>
                </form>
              </div>

              <div className="column-1 col-md-3 col-sm-6 col-xs-12 addressline">
                <h4 className="footer-title">Contact info</h4>
                <p>
                  <span className="contact-icon glyphicon glyphicon-map-marker" />
                  &nbsp;&nbsp;Prime Design Engineering LLC,<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Portland, Oregon, USA
                </p>
                <p>
                  <span className="contact-icon glyphicon glyphicon-phone-alt" />
                  &nbsp;&nbsp;+1 408 940 4493
                </p>
                <br />
                <p>
                  <span className="contact-icon glyphicon glyphicon-map-marker" />
                  &nbsp;&nbsp;Prime Design India Enterprises,<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Annur, Coimbatore Dist - 641653,<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Tamilnadu, INDIA
                </p>
                <p>
                  <span className="contact-icon glyphicon glyphicon-phone-alt" />
                  &nbsp;&nbsp;+91 9597066072
                </p>
                <br />
                <p>
                  <span className="contact-icon glyphicon glyphicon-envelope" />
                  &nbsp;&nbsp;info@primedesignindia.com
                </p>
                <p>
                  <span className="contact-icon glyphicon glyphicon-globe" />
                  &nbsp;&nbsp;www.primedesignindia.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row copy">
        <div className="container">
          <Copyright variant={variant} />
        </div>
      </div>
    </div>
  );
}
