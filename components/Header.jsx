import { getServices } from "../lib/site-data";
import { toPublicPath } from "../lib/routes";

export default async function Header() {
  const services = await getServices();
  return (
    <nav className="navbar navbar-default header navbar-fixed-top">
      <div className="container">
        <div className="navbar-header">
          <button
            type="button"
            className="navbar-toggle collapsed"
            data-toggle="collapse"
            data-target="#bs-example-navbar-collapse-1"
            aria-expanded="false"
            suppressHydrationWarning
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="icon-bar" />
            <span className="icon-bar" />
            <span className="icon-bar" />
          </button>
          <a href="/">
            <img className="logoimg" src="/assets/images/logo-vector.png" alt="Logo" />
          </a>
        </div>

        <div className="collapse navbar-collapse" id="bs-example-navbar-collapse-1">
          <ul className="list-inline pull-right extraInfo">
            <li className="list-item">
              <span className="glyphicon glyphicon-phone-alt" />
              &nbsp;&nbsp;+1 408 940 4493
            </li>
            <li className="list-item">
              <span className="glyphicon glyphicon-phone-alt" />
              &nbsp;&nbsp;+91 9597066072
            </li>
            <li className="list-item">
              <span className="glyphicon glyphicon-envelope" />
              &nbsp;&nbsp;info@primedesignindia.com
            </li>
          </ul>
          <ul className="nav navbar-nav navigation">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/about">About us</a>
            </li>
            <li className="dropdown-nav">
              <a href="">Services</a>
              <ul>
                {services.map((service) => (
                  <li key={service.id || service.slug}>
                    <a href={toPublicPath(service.slug)}>{service.title}</a>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <a href="/customers">Customers</a>
            </li>
            <li>
              <a href="/contact">Contact us</a>
            </li>
            <li>
              <a href="/apply">Apply Now</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
