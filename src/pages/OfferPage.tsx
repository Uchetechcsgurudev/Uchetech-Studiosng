import React from 'react';
import { MegaOffer } from '../components/MegaOffer';
import { SEO } from '../components/SEO';

export const OfferPage = () => {
  return (
    <>
      <SEO 
        title="2026 Mega Offer | Uchetech Studiosng"
        description="Claim our limited 2026 Mega Offer. Transform your business with a premium brand revamp, website upgrade, and content mastery plan."
      />
      <div className="pt-20">
        <MegaOffer />
      </div>
    </>
  );
};
