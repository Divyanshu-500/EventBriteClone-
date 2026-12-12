import React, { useState } from 'react';
import { Info, ArrowLeft } from 'lucide-react';

const APIKeysPage: React.FC = () => {
  const [showCreate, setShowCreate] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  if (showCreate) {
    return (
      <div className="max-w-7xl lg:ml-8 px-4 md:px-8 pt-12 pb-12">
        <div className="bg-white border border-[#d1d1d6] rounded-[4px] px-6 pt-4 pb-12 shadow-sm">
          <div className="flex items-baseline gap-4 mb-2">
            <h1 className="text-[52px] font-black text-[#1e0a3c] tracking-tight">Request a new key</h1>
            <button
              onClick={() => setShowCreate(false)}
              className="text-[#3d5af1] text-[13px] font-medium hover:underline flex items-center gap-1"
            >
              « Manage Apps
            </button>
          </div>
          <div className="h-[1px] bg-[#dbdae3] w-full mb-4" />

          <div className="space-y-8 max-w-5xl">
            {/* Contact Information */}
            <section className="space-y-4">
              <h2 className="text-[25px] font-black text-[#1e0a3c]">Contact Information</h2>

              <div className="space-y-4">
                {[
                  { label: 'First Name *', type: 'text' },
                  { label: 'Last Name *', type: 'text' },
                  { label: 'Company Name', type: 'text' }
                ].map((field, idx) => (
                  <div key={idx} className="flex flex-col md:flex-row md:items-center gap-6">
                    <label className="text-[14px] text-[#39364f] font-medium md:w-56 md:text-right">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      className="flex-1 max-w-xl border border-[#dbdae3] rounded-[2px] px-4 py-2.5 text-[15px] outline-none focus:border-[#3d5af1] transition-colors"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Application Details */}
            <section className="space-y-4">
              <h2 className="text-[25px] font-black text-[#1e0a3c]">Application Details</h2>

              <div className="space-y-4">
                {[
                  { label: 'Application URL *', type: 'text' },
                  { label: 'OAuth Redirect URI', type: 'text' },
                  { label: 'Application Name *', type: 'text' },
                  { label: 'Description *', type: 'textarea' }
                ].map((field, idx) => (
                  <div key={idx} className="flex flex-col md:flex-row md:items-start gap-6">
                    <label className="text-[14px] text-[#39364f] font-medium md:w-56 md:text-right pt-2.5">
                      {field.label}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea className="flex-1 max-w-xl border border-[#dbdae3] rounded-[2px] px-4 py-2.5 text-[15px] outline-none focus:border-[#3d5af1] h-32 transition-colors" />
                    ) : (
                      <input
                        type={field.type}
                        className="flex-1 max-w-xl border border-[#dbdae3] rounded-[2px] px-4 py-2.5 text-[15px] outline-none focus:border-[#3d5af1] transition-colors"
                      />
                    )}
                  </div>
                ))}
              </div>
            </section>

            <div className="pt-4 space-y-8 md:ml-[33.333%]">
              <div className="flex items-start gap-4">
                <input
                  type="checkbox"
                  id="terms"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="w-5 h-5 mt-0.5 accent-[#3d5af1] border-[#dbdae3] rounded-sm"
                />
                <label htmlFor="terms" className="text-[15px] text-[#39364f] leading-relaxed">
                  I have read the <span className="text-[#3d5af1] cursor-pointer hover:underline font-medium">terms of use</span> and agree to their terms.
                </label>
              </div>

              <button
                disabled={!termsAccepted}
                className={`px-8 py-3 rounded-[4px] text-[15px] font-bold transition-all ${termsAccepted ? 'bg-[#d1410c] hover:bg-[#b0370a] text-white shadow-md transform hover:-translate-y-0.5' : 'bg-[#eeedf2] text-[#a9a8b3] cursor-not-allowed'
                  }`}
              >
                Create Key
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl lg:ml-8 px-4 md:px-8 pt-12 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <h1 className="text-[52px] font-black text-[#1e0a3c] tracking-tight">API Keys</h1>
        <button
          onClick={() => setShowCreate(true)}
          className="bg-[#d1410c] hover:bg-[#b0370a] text-white font-bold px-6 py-2.5 rounded-[4px] text-[14px] shadow-sm transition-colors w-fit uppercase tracking-wide"
        >
          Create API Key
        </button>
      </div>
      <div className="h-[1px] bg-[#eeedf2] w-full mb-6" />

      <div className="space-y-6">
        <button className="text-[#3d5af1] text-[14.5px] font-medium hover:underline">
          Learn more about API authentication
        </button>

        <div className="bg-[#f8f7fa] border border-[#eeedf2] rounded-[2px] px-6 py-4 flex items-center gap-4">
          <Info className="w-4 h-4 text-[#39364f]" />
          <p className="text-[13px] text-[#39364f] leading-normal flex-1">
            There are no application keys associated with this account. If you'd like to get started developing an application using <span className="text-blue-600 cursor-pointer hover:underline">Eventbrite's API</span>, then create a key now.
          </p>
        </div>
      </div>
    </div>
  );
};

export default APIKeysPage;
