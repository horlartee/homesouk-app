"use client";
import { useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import Link from "next/link";
import { ListImage } from "../../../public";
import Homecard from "@/components/card/Homecard";
import ListCard from "@/components/card/Listcard";
import AppButton from "@/components/buttons/AppButton";

export default function Lists() {
  const [queryParam, setQueryParam] = useState("approvedlisting"); // ["buy", "lease", "rent"
  const navbuttons = [
    {
      name: "Approved Listing",
      queryParam: "approvedlisting",
    },
    {
      name: "Review Ongoing",
      queryParam: "reviewongoing",
    },
  ];

  const handleNavButtonClick = (queryParam: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set("type", queryParam);
    window.history.pushState({}, "", url.toString());
    setQueryParam(queryParam);
  };

  return (
    <DashboardLayout>
      <div className="App__list">
        <h2>My Listed Homes</h2>
        <div className="App__list__container">
          <div className="App__list-menu">
            <div className="App__list__top">
              {navbuttons.map((button) => (
                <button
                  key={button.name}
                  onClick={() => handleNavButtonClick(button.queryParam)}
                  className={`App__list__top__button ${
                    button.queryParam === queryParam ? "active" : ""
                  }`}
                >
                  {button.name}
                </button>
              ))}
            </div>
            <div className="App__list-buttons">
              {/* <button>Create Distress Alerts</button> */}
              {/*  <button>Add Listing</button> */}
              <Link href="/home/list">
                <AppButton label="Add Listing" className="app-listing-btn" />
              </Link>
            </div>
          </div>
          <div className="App__list__body mt-[3rem]">
            <div className="App__list__body-bottom">
              <div className="App__list__body--cards">
                <ListCard
                  image={ListImage}
                  title="Luxurious Home"
                  price="NGN 9540.99"
                  location="23 Ikoyi, Lagos Nigeria."
                  bedRooms="10 Bedrooms"
                  bathRooms="12 Bathrooms"
                  isReadytoMove={true}
                  viewUrl={`/home/details/${1}`}
                  editUrl={`/home/edit/${1}`}
                />
                <ListCard
                  image={ListImage}
                  title="Luxurious Home"
                  price="NGN 9540.99"
                  location="23 Ikoyi, Lagos Nigeria."
                  bedRooms="10 Bedrooms"
                  bathRooms="12 Bathrooms"
                  isReadytoMove={true}
                  viewUrl={`/home/details/${1}`}
                  editUrl={`/home/edit/${1}`}
                />
                <ListCard
                  image={ListImage}
                  title="Luxurious Home"
                  price="NGN 9540.99"
                  location="23 Ikoyi, Lagos Nigeria."
                  bedRooms="10 Bedrooms"
                  bathRooms="12 Bathrooms"
                  isReadytoMove={false}
                  viewUrl={`/home/details/${1}`}
                  editUrl={`/home/edit/${1}`}
                />
                <ListCard
                  image={ListImage}
                  title="Luxurious Home"
                  price="NGN 9540.99"
                  location="23 Ikoyi, Lagos Nigeria."
                  bedRooms="10 Bedrooms"
                  bathRooms="12 Bathrooms"
                  isReadytoMove={true}
                  viewUrl={`/home/details/${1}`}
                  editUrl={`/home/edit/${1}`}
                />
                <ListCard
                  image={ListImage}
                  title="Luxurious Home"
                  price="NGN 9540.99"
                  location="23 Ikoyi, Lagos Nigeria."
                  bedRooms="10 Bedrooms"
                  bathRooms="12 Bathrooms"
                  isReadytoMove={true}
                  viewUrl={`/home/details/${1}`}
                  editUrl={`/home/edit/${1}`}
                />
                <ListCard
                  image={ListImage}
                  title="Luxurious Home"
                  price="NGN 9540.99"
                  location="23 Ikoyi, Lagos Nigeria."
                  bedRooms="10 Bedrooms"
                  bathRooms="12 Bathrooms"
                  isReadytoMove={true}
                  viewUrl={`/home/details/${1}`}
                  editUrl={`/home/edit/${1}`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
