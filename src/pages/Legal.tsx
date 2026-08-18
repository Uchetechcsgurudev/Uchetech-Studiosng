import React from 'react';
import { motion } from 'motion/react';
import { SEO } from '../components/SEO';
import { Shield, Lock, FileText, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Legal = ({ type }: { type: 'privacy' | 'terms' }) => {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service';
  const description = isPrivacy 
    ? 'How we collect, use, and protect your personal data.' 
    : 'The terms and conditions for using our services.';

  return (
    <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <SEO 
        title={`${title} | Uchetech Studios`} 
        description={description}
        url={`https://www.uchetechstudiosng.com.ng/${type}`}
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: title, url: `/${type}` }
        ]}
      />
      
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-gray-400 hover:text-brand-dark transition-colors mb-12 group"
          >
            <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-white transition-all">
              <ArrowLeft size={20} />
            </div>
            <span className="font-bold uppercase tracking-widest text-sm">Back to Home</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[40px] p-10 md:p-20 shadow-xl border border-gray-100"
          >
            <div className="flex items-center gap-6 mb-12">
              <div className="w-20 h-20 bg-brand-blue/10 rounded-3xl flex items-center justify-center text-brand-blue">
                {isPrivacy ? <Lock size={40} /> : <FileText size={40} />}
              </div>
              <div>
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
                  {title}
                </h1>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-sm mt-2">
                  Last Updated: March 26, 2026
                </p>
              </div>
            </div>

            <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-12">
              {isPrivacy ? (
                <>
                  <section>
                    <h2 className="text-2xl font-bold text-brand-dark mb-4 flex items-center gap-3">
                      <Shield className="text-brand-blue" size={24} />
                      1. Information We Collect
                    </h2>
                    <p>
                      We collect information you provide directly to us, such as when you fill out a contact form, subscribe to our newsletter, or communicate with us. This may include your name, email address, phone number, and business details.
                    </p>
                  </section>
                  <section>
                    <h2 className="text-2xl font-bold text-brand-dark mb-4">2. How We Use Your Information</h2>
                    <p>
                      We use the information we collect to provide, maintain, and improve our services, communicate with you, and send you marketing communications that we believe may be of interest to you.
                    </p>
                  </section>
                  <section>
                    <h2 className="text-2xl font-bold text-brand-dark mb-4">3. Data Security</h2>
                    <p>
                      We implement reasonable security measures to protect your personal information from unauthorized access, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
                    </p>
                  </section>
                  <section>
                    <h2 className="text-2xl font-bold text-brand-dark mb-4">4. Your Rights</h2>
                    <p>
                      You have the right to access, update, or delete your personal information. If you wish to exercise these rights, please contact us at ikechukwu.jemimah@gmail.com.
                    </p>
                  </section>
                </>
              ) : (
                <>
                  <section>
                    <h2 className="text-2xl font-bold text-brand-dark mb-4">1. Acceptance of Terms</h2>
                    <p>
                      By accessing or using the services provided by Uchetech Studiosng, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                    </p>
                  </section>
                  <section>
                    <h2 className="text-2xl font-bold text-brand-dark mb-4">2. Services Provided</h2>
                    <p>
                      Uchetech Studiosng provides digital engineering, branding, and growth strategy services. The specific scope of work for each project will be defined in a separate agreement or proposal.
                    </p>
                  </section>
                  <section>
                    <h2 className="text-2xl font-bold text-brand-dark mb-4">3. Intellectual Property</h2>
                    <p>
                      Unless otherwise agreed in writing, all intellectual property rights in the deliverables provided to you will remain the property of Uchetech Studiosng until full payment is received.
                    </p>
                  </section>
                  <section>
                    <h2 className="text-2xl font-bold text-brand-dark mb-4">4. Limitation of Liability</h2>
                    <p>
                      Uchetech Studiosng shall not be liable for any indirect, incidental, or consequential damages arising out of or in connection with the use of our services.
                    </p>
                  </section>
                </>
              )}
            </div>

            <div className="mt-20 pt-12 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                  <Shield size={20} />
                </div>
                <p className="text-sm font-bold text-gray-400">
                  Your data is safe with us. <br />
                  <span className="text-brand-dark">NDPR Compliant.</span>
                </p>
              </div>
              <Link 
                to="/contact" 
                className="bg-brand-dark text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm hover:bg-brand-blue transition-all shadow-xl hover:shadow-brand-blue/30"
              >
                Questions? Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
