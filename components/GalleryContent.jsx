export default function GalleryContent({ images }) {
  return (
    <div className="wrapper">
      <div className="content-container container padding gallery-page">
        <h3 className="page-title"><b>Gallery</b></h3>
        <div className="public-gallery-grid">
          {images.map((item) => (
            <figure key={item.id}>
              <img src={item.image_url} alt={item.alt_text || item.title || "Prime Design gallery"} />
              {item.title ? <figcaption>{item.title}</figcaption> : null}
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
