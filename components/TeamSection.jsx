export default function TeamSection({ members }) {
  if (!members.length) return null;

  return (
    <section className="team-section container padding">
      <h3 className="page-title"><b>Our Team</b></h3>
      <div className="team-grid">
        {members.map((member) => (
          <article className="team-member" key={member.id}>
            {member.image_url ? <img src={member.image_url} alt={member.name} /> : null}
            <div>
              <h4>{member.name}</h4>
              <p className="team-role">{member.role}</p>
              {member.bio ? <p>{member.bio}</p> : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
