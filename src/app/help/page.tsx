"use client";
import { useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { ArrowDown2, ArrowUp2, CallCalling, Location } from "iconsax-react";
import AppModal from "@/components/modal/Appmodal";
import { IoMdMail } from "react-icons/io";
import MiniModal from "@/components/modal/Minimodal";
import { CheckMark } from "../../../public";
import Image from "next/image";
import Link from "next/link";

const HelpCenter = () => {
  const [activeTab, setActiveTab] = useState<any>(null); // Change to null initially
  const [showModal, setShowModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  const faqLinks = [
    {
      question: "What is Homesouk?",
      answer:
        "Homesouk is a real estate platform that connects home owners and buyers to real estate",
    },
    {
      question: "What is Homesouk?",
      answer:
        "Homesouk is a real estate platform that connects home owners and buyers to real estate",
    },
    {
      question: "What is Homesouk?",
      answer:
        "Homesouk is a real estate platform that connects home owners and buyers to real estate",
    },
    {
      question: "What is Homesouk?",
      answer:
        "Homesouk is a real estate platform that connects home owners and buyers to real estate",
    },
  ];

  const handleTabClick = (index: number) => {
    setActiveTab((prevTab: any) => (prevTab === index ? null : index));
  };

  return (
    <DashboardLayout>
      <div className="App__helpcenter">
        <div className="App__helpcenter-header">
          <h2>Help Center</h2>
          <p>
            Have questions about our services? Click below to view responses to
            the most common questions
          </p>
        </div>
        <div className="App__helpcenter-body">
          <div className="App__helpcenter-body-questions">
            {faqLinks.map((link, index) => (
              <div
                className={`App__helpcenter-body-questions-link ${
                  activeTab === index ? "active" : ""
                }`}
                key={index}
                onClick={() => handleTabClick(index)}
              >
                <h3>
                  {link.question}
                  {activeTab === index ? <ArrowUp2 /> : <ArrowDown2 />}
                </h3>
                {activeTab === index && <p>{link.answer}</p>}{" "}
              </div>
            ))}
          </div>
        </div>
        <div className="App__helpcenter-footer mt-[3em]">
          <p>Still Have a Question?</p>
          <button onClick={() => setShowModal(true)}>
            Contact us Directly
          </button>
        </div>
      </div>
      <AppModal
        visible={showModal}
        onCanel={() => setShowModal(false)}
        closable={true}
      >
        <div className="App__helpcenter-contact mt-[1rem]">
          <form>
            <p>Any question or remarks? Just write us a message!</p>
            <div className="helpcenter__message">
              <label htmlFor="message">Message</label>
              <input
                name="message"
                placeholder="Write your message..."
                required
              />
            </div>
            <div className="helpcenter__submit">
              <button>Send Message</button>
            </div>
          </form>
          <div className="modalhelpcenter__footer">
            <div className="helpcenter__footer-items">
              <CallCalling
                size="24"
                color="rgba(0, 0, 0, 0.50)"
                variant="Bold"
              />
              <p>+234 80493456</p>
            </div>
            <div className="helpcenter__footer-items">
              <IoMdMail size="24" color="rgba(0, 0, 0, 0.50)" variant="Bold" />
              <p>HomeSouk@gmail.com</p>
            </div>
            <div className="helpcenter__footer-items">
              <Location size="24" color="rgba(0, 0, 0, 0.50)" variant="Bold" />
              <p>132 Idumota lagos States, Nigeria</p>
            </div>
          </div>
        </div>
      </AppModal>
      {/* Success Modal */}
      <MiniModal
        visible={successModal}
        onCanel={() => setSuccessModal(false)}
        closable={true}
      >
        <div className="App__helpcenter-contact-success mt-[1rem]">
          <div className="helpcenter__success">
            <h2>Message Sent Sent</h2>
            <Image src={CheckMark} alt="checkmark" />
            <p>Your message has been received</p>
            <Link href="/">Continue Exploring Homes!</Link>
          </div>
        </div>
      </MiniModal>
    </DashboardLayout>
  );
};

export default HelpCenter;
