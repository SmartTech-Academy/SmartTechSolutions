import Context from "@/context/Context";
import { Provider } from "react-redux";
import Store from "@/redux/store";

import PageHead from "@/pages/Head";
import HeaderContainer from "@/my_components/Header/HeaderContainer";
import Separator from "@/components/Common/Separator";
import MobileMenu from "@/my_components/Header/MobileMenu";
import Cart from "@/my_components/Header/Offcanvas/Cart";
import BackToTop from "@/my_components/BackToTop/BackToTop_1";
import Footer from "@/my_components/Footer/Footer";

import ReferralPage from "@/my_components/_Referral/ReferralPage";

const Referral = () => {
  return (
    <>
      <PageHead
        title="Referral Programme | SmartTech Solutions"
        description="Introduce a business to SmartTech Solutions and earn 10% of their first project payment when they sign with us."
        image="/app_images/og/smarttech-og-default.webp"
        path="/referral"
      />

      <Provider store={Store}>
        <Context>
          <MobileMenu />
          <HeaderContainer headerSticky="rbt-sticky" headerType="" />
          <Cart />

          <ReferralPage />

          <BackToTop />
          <Separator />
          <Footer />
        </Context>
      </Provider>
    </>
  );
};

export default Referral;
