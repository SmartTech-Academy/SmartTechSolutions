import ScrollRevealSection from "@/my_components/_Global/ScrollRevealSection";
import ReferralForm from "./ReferralForm";

// Referral reward: 10%, management decision 1 Dec 2026.
// TODO (team): confirm exact terms before this goes live, e.g. paid after the
// referred client's first project payment clears, new clients only, no cap
// on referrals per person. Copy below is written loosely enough to not
// contradict whatever the team finalizes, but should be reviewed.
const REWARD_PERCENT = "10%";

const ReferralPage = () => {
  return (
    <main className="rbt-main-wrapper referral-page">
      <section className="rbt-section-gap">
        <div className="container">
          <ScrollRevealSection className="row justify-content-center text-center mb--50">
            <div className="col-lg-8">
              <span className="subtitle bg-primary-opacity">Referral Programme</span>
              <h1 className="title mt--20">Know a business that needs us? Get rewarded.</h1>
              <p className="description has-medium-font-size mt--20">
                Introduce a business that signs a project with us and earn {REWARD_PERCENT} of
                the first project payment. No limit on how many businesses you can introduce.
              </p>
            </div>
          </ScrollRevealSection>

          <ScrollRevealSection style={{ "--reveal-delay": "0.08s" }}>
            <ReferralForm />
          </ScrollRevealSection>
        </div>
      </section>
    </main>
  );
};

export default ReferralPage;
