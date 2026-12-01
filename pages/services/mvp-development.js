import Context from "@/context/Context";
import { Provider } from "react-redux";
import Store from "@/redux/store";
import Link from "next/link";

import PageHead from "@/pages/Head";
import HeaderContainer from "@/my_components/Header/HeaderContainer";
import Separator from "@/components/Common/Separator";
// import EventsOnSmartTech from "@/my_components/_Events/EventsOnSmartTech";
import MobileMenu from "@/my_components/Header/MobileMenu";
import Cart from "@/my_components/Header/Offcanvas/Cart";
import BackToTop from "@/my_components/BackToTop/BackToTop_1";

import MVPDevelopmentServices from "@/my_components/_Services/InnerPages/MVPDevelopmentServices";

import Footer from "@/my_components/Footer/Footer";
import { getRecentPosts } from "@/helper/wpgraphql";




const MVPDevelopment = ({ blogPosts }) => {

    return (

        <>

            <PageHead
                title="MVP Development Company in Nigeria | SmartTech Solutions"
                description="MVP development company in Nigeria. SmartTech Solutions builds market-ready MVPs fast, packages from USD 4,000. See MVP development cost."
                image="/app_images/services/service_images/smarttech_mvp_development.png"
                path="/services/mvp-development"
            />

            <Provider store={Store}>
                <Context>
                    <MobileMenu />
                    <HeaderContainer headerSticky="rbt-sticky" headerType="" />
                    <Cart />


                    <MVPDevelopmentServices blogPosts={blogPosts} />


                    <BackToTop />

                    <Separator />
                    <Footer />
                </Context>
            </Provider>

        </>

    );

};

export default MVPDevelopment;

// Server-rendered so the "Blog Posts" section has real content in the
// initial HTML instead of relying on the client-side fetch alone.
export async function getStaticProps() {
  const blogPosts = await getRecentPosts(4, { excludeCategoryName: "NEWS" }).catch(() => []);

  return {
    props: { blogPosts },
    revalidate: 3600,
  };
}
