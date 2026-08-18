import React from 'react';
import { MegaOffer } from '../components/MegaOffer';
import { SEO } from '../components/SEO';

export const OfferPage = () => {
  return (
    <>
      <SEO 
        title="2026 Mega Offer | Uchetech Studios"
        description="Claim our limited 2026 Mega Offer. Transform your business with a premium brand revamp, website upgrade, and content mastery plan."
        keywords="2026 mega offer, business growth deal, branding package, website upgrade Nigeria, business automation offer"
        url="https://www.uchetechstudiosng.com.ng/2026-offer"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "2026 Offer", url: "/2026-offer" }
        ]}
      />
      <div className="pt-20">
        <MegaOffer />
      </div>
    </>
  );
};
