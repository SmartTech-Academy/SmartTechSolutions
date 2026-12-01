import Image from "next/image";
import Link from "next/link";

// TODO (team): supply real leadership content, name, role, a photo in
// public/app_images/about/leadership/, and a LinkedIn URL per person. This
// section renders nothing until at least one entry exists here, deliberately,
// rather than shipping fabricated names/photos to a live marketing page.
const LEADERS = [];

const LeadershipSection = () => {
  if (LEADERS.length === 0) return null;

  return (
    <div className="rbt-team-area rbt-section-gap bg-color-extra2">
      <div className="container">
        <div className="row mb--60">
          <div className="col-lg-12">
            <div className="section-title text-center">
              <span className="subtitle bg-primary-opacity">Who we are</span>
              <h2 className="title">Leadership</h2>
            </div>
          </div>
        </div>

        <div className="row g-5 justify-content-center">
          {LEADERS.map((leader) => (
            <div className="col-lg-3 col-md-6 col-sm-6 col-12" key={leader.name}>
              <div className="rbt-team-member text-center">
                <div className="thumbnail">
                  <Image src={leader.photo} width={220} height={220} alt={`${leader.name}, ${leader.role} at SmartTech Solutions`} />
                </div>
                <h5 className="title mt--20">{leader.name}</h5>
                <span className="subtitle">{leader.role}</span>
                {leader.linkedIn ? (
                  <div className="social-icon mt--10">
                    <Link href={leader.linkedIn} target="_blank" rel="noopener noreferrer" aria-label={`${leader.name} on LinkedIn`}>
                      <i className="feather-linkedin"></i>
                    </Link>
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LeadershipSection;
