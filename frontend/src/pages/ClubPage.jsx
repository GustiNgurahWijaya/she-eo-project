import React, { useState } from 'react';
import { Crown, Sparkles, ShieldCheck, Zap, Gift, ArrowRight, Check } from 'lucide-react';

export default function ClubPage({ onSelectTier, currentUser, showToast }) {
  const CLUB_TIERS = [
    {
      id: 'Associate',
      name: 'Associate',
      spend: 'Entry Tier',
      spendNum: 0,
      badge: 'Welcome Suite',
      description: 'An exclusive gateway for visionary women beginning their journey with she~eo.',
      highlightColor: 'border-[#FEEDD3]/30',
      benefits: [
        'Complimentary standard shipping across Indonesia',
        'Early access to seasonal capsule collections',
        'Birthday privilege voucher (10% OFF)',
        'Exclusive invitations to She EO Community Circles'
      ]
    },
    {
      id: 'Executive',
      name: 'Executive',
      spend: 'IDR 2.5M / Year',
      spendNum: 2500000,
      badge: 'Most Popular',
      popular: true,
      description: 'Engineered for professionals and leaders who demand uncompromised comfort and priority.',
      highlightColor: 'border-[#FEEDD3] bg-[#2B0009]',
      benefits: [
        'Complimentary express shipping nationwide',
        'Priority 24-hour ultra-early access before public drops',
        'Permanent 10% privilege discount on all Mix & Match bundles',
        'Private personal styling consultation sessions (Virtual/In-person)',
        'Priority assistance via VIP Concierge Care'
      ]
    },
    {
      id: 'Board of Director',
      name: 'Board of Director',
      spend: 'IDR 7.5M / Year',
      spendNum: 7500000,
      badge: 'Pinnacle VIP',
      description: 'The pinnacle of luxury. Unrestricted high-end styling experiences with our highest tier of privileges.',
      highlightColor: 'border-[#FEEDD3]/30',
      benefits: [
        'Complimentary priority VIP international & express shipping',
        'Private 48-hour ultra-early access to limited drop collections',
        'Permanent 15% storewide privilege discount',
        'Special invitations to the annual She EO Gala & Leadership Retreat',
        'Exclusive luxury gift box delivered on every membership anniversary'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#3E000D] text-[#FEEDD3] pt-10 pb-20 px-4 sm:px-6 lg:px-8 text-left">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* --- HERO SECTION --- */}
        <div className="text-center space-y-5 max-w-3xl mx-auto pt-6">
          <div className="inline-flex items-center space-x-2 bg-[#2B0009] border border-[#FEEDD3]/30 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.25em]">
            <Crown className="w-3.5 h-3.5 text-[#FEEDD3]" />
            <span>The VIP Executive Circle</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight leading-tight">
            Elevate Your Active Status
          </h1>
          <p className="text-sm sm:text-base text-[#FEEDD3]/80 font-light leading-relaxed max-w-2xl mx-auto">
            She EO Club is an elite ecosystem designed for visionary women. Experience elevated luxury shopping, tiered rewards, and bespoke executive privileges.
          </p>
        </div>

        {/* --- PRIVILEGES HIGHLIGHT BAR --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#2B0009] border border-[#FEEDD3]/15 rounded-3xl p-6 sm:p-8 shadow-xl">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-[#FEEDD3]/10 rounded-2xl border border-[#FEEDD3]/20 shrink-0">
              <Zap className="w-6 h-6 text-[#FEEDD3]" />
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider">Priority Access</h4>
              <p className="text-xs text-[#FEEDD3]/70 font-light mt-1">
                Secure early entry to new releases before public availability.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 bg-[#FEEDD3]/10 rounded-2xl border border-[#FEEDD3]/20 shrink-0">
              <Gift className="w-6 h-6 text-[#FEEDD3]" />
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider">Tier Perpetual Perks</h4>
              <p className="text-xs text-[#FEEDD3]/70 font-light mt-1">
                Automated checkout discounts and tailored anniversary privileges.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 bg-[#FEEDD3]/10 rounded-2xl border border-[#FEEDD3]/20 shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#FEEDD3]" />
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider">Concierge Service</h4>
              <p className="text-xs text-[#FEEDD3]/70 font-light mt-1">
                Dedicated styling assistant for fit recommendations and exchanges.
              </p>
            </div>
          </div>
        </div>

        {/* --- TIER SELECTION CARDS --- */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-serif text-3xl font-normal">Membership Tier Structure</h2>
            <p className="text-xs text-[#FEEDD3]/70 tracking-wider uppercase">
              Select your plan or elevate your status based on annual spending accumulation
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
            {CLUB_TIERS.map((tier) => {
              const isCurrentTier = currentUser?.tier === tier.id;

              return (
                <div 
                  key={tier.id}
                  className={`relative rounded-[32px] p-8 flex flex-col justify-between border transition-all duration-300 hover:scale-[1.02] shadow-2xl ${tier.highlightColor} ${tier.popular ? 'ring-2 ring-[#FEEDD3]' : ''}`}
                >
                  {/* Badge Status */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] bg-[#FEEDD3]/15 px-3 py-1 rounded-full border border-[#FEEDD3]/20">
                      {tier.badge}
                    </span>
                    <Crown className={`w-5 h-5 ${tier.popular ? 'text-[#FEEDD3]' : 'text-[#FEEDD3]/50'}`} />
                  </div>

                  {/* Header Tier */}
                  <div className="space-y-3 mb-6">
                    <h3 className="font-serif text-3xl font-bold">{tier.name}</h3>
                    <p className="text-xs font-semibold text-[#FEEDD3]/90 tracking-widest uppercase">
                      {tier.spend}
                    </p>
                    <p className="text-xs text-[#FEEDD3]/70 leading-relaxed font-light">
                      {tier.description}
                    </p>
                  </div>

                  <div className="border-t border-[#FEEDD3]/15 my-4"></div>

                  {/* List Benefits */}
                  <div className="space-y-3 flex-grow mb-8">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#FEEDD3]/60 mb-2">
                      Key Privileges & Rewards:
                    </p>
                    {tier.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start space-x-3 text-xs text-[#FEEDD3]/90">
                        <Check className="w-4 h-4 text-[#FEEDD3] shrink-0 mt-0.5" />
                        <span className="font-light">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <div>
                    {isCurrentTier ? (
                      <div className="w-full bg-[#FEEDD3] text-[#3E000D] py-3.5 rounded-full text-xs font-extrabold uppercase tracking-widest text-center shadow">
                        ✓ Current Active Tier
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          if (onSelectTier) {
                            onSelectTier(tier);
                          } else {
                            showToast(`Please sign in to select the ${tier.name} tier.`);
                          }
                        }}
                        className={`cursor-pointer w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center space-x-2 ${
                          tier.popular 
                            ? 'bg-[#FEEDD3] text-[#3E000D] hover:bg-white shadow-lg' 
                            : 'bg-[#2B0009] border border-[#FEEDD3]/30 hover:border-[#FEEDD3] text-[#FEEDD3]'
                        }`}
                      >
                        <span>{currentUser ? `Upgrade to ${tier.name}` : `Select ${tier.name}`}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}