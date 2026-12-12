import React from 'react';
import { ChevronDown, User } from 'lucide-react';

interface FormFieldProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

const FormField: React.FC<FormFieldProps> = ({ label, children, className = "" }) => (
  <div className={`flex flex-col w-full ${className}`}>
    <label className="text-[14px] font-normal text-black mb-1.5">{label}</label>
    {children}
  </div>
);

const FormInput: React.FC<{ defaultValue?: string; placeholder?: string }> = ({ defaultValue, placeholder }) => (
  <input
    type="text"
    defaultValue={defaultValue}
    placeholder={placeholder}
    className="w-full border border-[#dbdae3] rounded-[2px] py-1.5 px-3 text-[14px] text-black outline-none focus:border-[#39364f] transition font-normal"
  />
);

const FormSelect: React.FC<{ children: React.ReactNode; defaultValue?: string }> = ({ children, defaultValue }) => (
  <div className="relative">
    <select 
      defaultValue={defaultValue}
      className="w-full border border-[#dbdae3] rounded-[2px] py-1.5 px-3 text-[14px] text-black appearance-none outline-none focus:border-[#39364f] bg-white cursor-pointer transition font-normal"
    >
      {children}
    </select>
    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
  </div>
);

const AddressFields: React.FC = () => (
  <div className="space-y-10">
    <FormField label="Address">
      <FormInput placeholder="" />
    </FormField>
    <FormField label="Address 2">
      <FormInput placeholder="" />
    </FormField>
    <FormField label="City">
      <FormInput placeholder="" />
    </FormField>
    <FormField label="Country">
      <FormSelect defaultValue="">
        <option value="" disabled>Select a Country</option>
        <option>United States</option>
        <option>United Kingdom</option>
        <option>India</option>
        <option>Canada</option>
        <option>Australia</option>
      </FormSelect>
    </FormField>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      <FormField label="Zip/Postal Code">
        <FormInput placeholder="" />
      </FormField>
      <FormField label="State">
        <FormSelect defaultValue="">
          <option value="" disabled>Select a State</option>
          <option>Maharashtra</option>
          <option>California</option>
          <option>New York</option>
          <option>London</option>
        </FormSelect>
      </FormField>
    </div>
  </div>
);

const ContactInfoPage: React.FC = () => {
  return (
    <div className="max-w-7xl lg:ml-8 px-4 md:px-8 pt-12 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-2 gap-2">
        <h1 className="text-[52px] font-black text-[#1e0a3c] tracking-tight">Account Information</h1>
        <p className="text-[13.5px] text-gray-500 font-medium whitespace-nowrap">Eventbrite account since Mar 20, 2026</p>
      </div>
      <div className="h-[1px] bg-[#eeedf2] w-full mb-12" />
      
      {/* Profile Photo Section */}
      <section className="mb-16">
        <h2 className="text-[24px] font-bold text-black mb-6 tracking-tight">Profile Photo</h2>
        <div className="w-[260px] h-[240px] border border-gray-200 rounded-xl p-2.5 bg-white shadow-sm/5">
          <div className="w-full h-full border border-dashed border-gray-400 rounded-lg flex flex-col items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer group px-2">
            <div className="text-[#3d5af1] mb-6">
              <User className="w-14 h-14 stroke-[1]" />
            </div>
            <p className="text-[17px] font-bold text-[#3d5af1] mb-2 uppercase tracking-[0.05em] text-center leading-tight">
              ADD A PROFILE <br /> IMAGE
            </p>
            <p className="text-[13px] text-gray-500 font-medium text-center leading-[1.3] px-2">
              Drag and drop or choose <br /> a file to upload
            </p>
          </div>
        </div>
      </section>

      {/* Main Form Sections */}
      <div className="max-w-2xl space-y-10">
        {/* Contact Information Section */}
        <section>
          <h2 className="text-[24px] font-bold text-black mb-8 tracking-tight">Contact Information</h2>
          <div className="space-y-10">
            <FormField label="Prefix">
              <FormSelect>
                <option>--</option>
                <option>Mr.</option>
                <option>Mrs.</option>
                <option>Ms.</option>
                <option>Miss</option>
                <option>Mx.</option>
                <option>Dr.</option>
                <option>Prof.</option>
                <option>Rev.</option>
              </FormSelect>
            </FormField>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <FormField label="First Name">
                <FormInput />
              </FormField>
              <FormField label="Last Name">
                <FormInput />
              </FormField>
            </div>

            <FormField label="Suffix">
              <FormInput />
            </FormField>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <FormField label="Home Phone">
                <FormInput />
              </FormField>
              <FormField label="Cell Phone">
                <FormInput />
              </FormField>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <FormField label="Job Title">
                <FormInput />
              </FormField>
              <FormField label="Company / Organization">
                <FormInput />
              </FormField>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <FormField label="Website">
                <FormInput />
              </FormField>
              <FormField label="Blog">
                <FormInput />
              </FormField>
            </div>
          </div>
        </section>

        {/* Home Address Section */}
        <section>
          <h2 className="text-[24px] font-black text-gray-900 mb-8 tracking-tight">Home Address</h2>
          <AddressFields />
        </section>

        {/* Billing Address Section */}
        <section>
          <h2 className="text-[24px] font-black text-gray-900 mb-8 tracking-tight">Billing Address</h2>
          <AddressFields />
        </section>

        {/* Shipping Address Section */}
        <section>
          <h2 className="text-[24px] font-black text-gray-900 mb-8 tracking-tight">Shipping Address</h2>
          <AddressFields />
        </section>

        {/* Work Address Section */}
        <section>
          <h2 className="text-[24px] font-black text-gray-900 mb-8 tracking-tight">Work Address</h2>
          <AddressFields />
        </section>

        {/* Save Button */}
        <div className="pb-12">
          <button className="bg-[#d1410c] hover:bg-[#b0370a] text-white font-bold py-2.5 px-10 rounded-[4px] text-[14px] shadow-sm transition-colors uppercase tracking-wide">
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoPage;
