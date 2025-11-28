import Image from "next/image";
import board from "../../assets/images/board.png";
import img from '../../assets/images/img.png'
export default function TabGovernance() {
  return (
    <div className="text-lg py-5">
      <p className="text-3xl font-bold" data-aos="fade-right">Our Governance Structure</p>
      <p className="text-gray-600 text-sm" data-aos="fade-right" data-aos-delay="200">
        LAPO Microfinance Bank's governance framework aligns management with
        shareholder interests while balancing stakeholder needs. The framework
        provides strategic direction, ensures regulatory compliance, and is
        built on accountability, transparency, independence, fairness, and
        discipline.The Board and its committees regularly review governance
        policies to reflect changes in regulations and best practices.
        Performance is assessed through compliance reviews with Central Bank of
        Nigeria and Financial Reporting Council of Nigeria codes. The Bank
        believes sound corporate practices are essential for transparency,
        attracting investment, protecting shareholders and stakeholders, and
        enhancing value.
      </p>

      <div className="flex justify-center my-30" data-aos="fade-up">
        <Image src={board} alt="" width={1000} height={1000} className="" />
      </div>

      <div className="bg-[#012413] p-10 grid md:grid-cols-2 grid-cols-1 text-white rounded-4xl">
        <div className=" ">
          <p className="text-4xl py-2" data-aos="fade-right">Making Finance Work for Everyone</p>
          <p className="text-[15px]" data-aos="fade-right" data-aos-delay="200">
            At LAPO Microfinance Bank, we are committed to breaking financial
            barriers and ensuring that everyone—regardless of background—has
            access to the financial services they need to thrive. From small
            business owners to everyday individuals, our inclusive financial
            solutions are designed to empower communities, foster growth, and
            create lasting impact. Because when opportunities are accessible to
            all, we all move forward together.
          </p>
          <button className="px-8 bg-primary py-2 text-white mt-5 rounded-2xl" data-aos="fade-right" data-aos-delay="500">
            Join us at Lapo
          </button>
        </div>
        <Image src={img} alt="" width={1000} height={1000} className="h-82 object-contain" data-aos="fade-left" />
      </div>
    </div>
  );
}
