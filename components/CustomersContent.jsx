export default function CustomersContent({ customers }) {
  return (
    <div className="wrapper">
      <div className="banner-5 container-fluid">
        <div className="imgrow">
          <img src="/assets/images/subpage/customers.jpg" width="100%" height="100%" alt="Our customers" />
        </div>
      </div>
      <div className="content-container container padding">
        <div className="title legacy-title-space">
          <h3 className="page-title"><b>Our Customers</b></h3>
        </div>
        <div className="content">
          <div className="left-side col-md-10 col-xs-12">
            <div className="row content-section">
              <h4 className="sub-title"><b>Customer satisfaction is a key driver for our business. We believe that delivering what our customers want is the best way to grow our company.</b></h4>
              <br />
              <p>Our customers&apos; success is our priority. We are committed to reliability and high quality service.</p>
              <br />
              <p>Below is a featured list of our valued customers:</p>
              <ul className="content-section-list">
                {customers.map((customer) => (
                  <li key={customer.id}>
                    {customer.website_url ? <a href={customer.website_url}>{customer.name}</a> : customer.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
