import ServicesAccordion from "./ServicesAccordion";
import ServicesInquiryForm from "./ServicesInquiryForm";

export default function ServicesIntegratedContact({
  deliveryReady,
}: {
  deliveryReady: boolean;
}) {
  return (
    <section aria-label="Integrated solutions and consultation" className="bg-its-offwhite py-12 md:py-16">
      <div className="layout-container">
        <div className="mx-auto grid max-w-[1180px] gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <h2 className="mb-5 border-l-[3px] border-[#2B5FB4] pl-4 text-[25px] font-semibold leading-tight tracking-[-0.03em] text-its-navy sm:text-[28px]">
              Integrated Solutions
            </h2>
            <ServicesAccordion />
          </div>

          <div>
            <h2 className="mb-5 border-l-[3px] border-[#2B5FB4] pl-4 text-[25px] font-semibold leading-tight tracking-[-0.03em] text-its-navy sm:text-[28px]">
              Let’s Talk
            </h2>
            <ServicesInquiryForm deliveryReady={deliveryReady} />
          </div>
        </div>
      </div>
    </section>
  );
}
