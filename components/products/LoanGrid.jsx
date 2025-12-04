"use client";
import React from "react";
import LoanItemLeft from "./LoanItemLeft";
import LoanItemRight from "./LoanItemRight";
export default function LoanShowcase() {
  return (
    <div className="py-20">
      {/* HEADER */}
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-4xl ">7 Ways to grow your future</h2>
        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          Whether you are saving for your children’s education, growing your
          business, or preparing for emergencies, our accounts are designed to
          help you achieve your financial goals with ease.
        </p>
      </div>
      <div className="lg:px-10 space-y-7">
        <LoanItemRight
          title="Regular Loan"
          description="This loan product is designed to operate on a group (union) methodology."
          img="https://res.cloudinary.com/dbpjskran/image/upload/v1764599871/undraw_money-received_eg1c_1_fjgspc.png"
          link="/products/regular-loan"
        />
        <LoanItemLeft
          title="MSME Loan"
          description="The LAPO Microfinance Bank “MSME Loan” is a credit product designed  specifically to support Micro, Small and Medium Enterprises (MSMEs)  operators in Nigeria."
          img="https://res.cloudinary.com/dbpjskran/image/upload/v1764599870/undraw_savings_uwjn_1_v8lso4.png"
          link="/products/regular-loan"
        />
        <LoanItemLeft
          title="Clean Energy Loan"
          description="This loan product is designed to provide Individual and Group with  clean energy products."
          img="https://res.cloudinary.com/dbpjskran/image/upload/v1764599870/undraw_quality-time_ay6x_1_b4i6tt.png"
          link="/products/regular-loan"
        />
        <LoanItemRight
          title="Fixed Deposit Loan"
          description="The Savings Plan Account is designed for individuals and groups who wish to save funds toward a particular project(s) over a specified period of time and earn interest on their savings."
          img="https://res.cloudinary.com/dbpjskran/image/upload/v1764599870/undraw_savings_uwjn_1_v8lso4.png"
          link="/products/regular-loan"
        />
        <LoanItemLeft
          title="Education Loan"
          description="Loans provided to enhance the quality of education. It supports parents  to meet education expenses for the children and owners of educational  institutions to enhance their facilities."
          img="https://res.cloudinary.com/dbpjskran/image/upload/v1764599869/undraw_credit-card-payment_3zqz_1_pn04e5.png"
          link="/products/regular-loan"
        />
        <LoanItemRight
          title="Special Loan"
          description="LAPO MFB Special loan product was developed to meet the credit needs of  existing regular loan clients who require bigger loan sizes to  strengthen their businesses."
          img="https://res.cloudinary.com/dbpjskran/image/upload/v1764599883/undraw_payments_nbqu_1_saoqvw.png"
          link="/products/regular-loan"
        />
        <LoanItemLeft
          title="Asset Loan"
          description="Agricultural financing is designed to help farmers achieve better results through the provision of agricultural loans."
          img="https://res.cloudinary.com/dbpjskran/image/upload/v1764599883/Group_3_rsvim7.png"
          link="/products/regular-loan"
        />
        <LoanItemRight
          title="Payroll Lending."
          description="LAPO Payroll Lending is a product that offers personal loans through  Payroll Lending to Civil Servants at the State and Federal levels"
          img="https://res.cloudinary.com/dbpjskran/image/upload/v1764599883/Group_3_rsvim7.png"
          link="/products/regular-loan"
        />
      </div>
    </div>
  );
}
