export default function ServiceContent({ service }) {
  return (
    <div className="wrapper">
      {service.banner_url ? (
        <div className="banner container-fluid">
          <div className="imgrow">
            <img src={service.banner_url} width="100%" height="100%" alt={service.title} />
          </div>
        </div>
      ) : null}
      <div className="content-container container padding">
        <div className={service.banner_url ? "title legacy-title-space" : "title"}>
          <h3 className="page-title"><b>{service.title}</b></h3>
        </div>
        <div className="content">
          <div className="left-side col-md-10 col-xs-12">
            <div
              className="row content-section"
              suppressHydrationWarning
              dangerouslySetInnerHTML={{ __html: service.content_html }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
