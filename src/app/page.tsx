"use client";
import { useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import Link from "next/link";
import { HouseImage, Filter, ProfileImage } from "../../public";
import Homecard from "@/components/card/Homecard";
import SearchInput from "@/components/inputs/SearchInput";
import Image from "next/image";
import type { MenuProps } from "antd";
import { Dropdown } from "antd";

export default function Home() {
  const [queryParam, setQueryParam] = useState("buy"); // ["buy", "lease", "rent"
  const navbuttons = [
    {
      name: "Buy",
      queryParam: "buy",
    },
    {
      name: "Lease",
      queryParam: "lease",
    },
    {
      name: "Rent",
      queryParam: "rent",
    },
  ];

  const handleNavButtonClick = (queryParam: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set("type", queryParam);
    window.history.pushState({}, "", url.toString());
    setQueryParam(queryParam);
  };

  const items: MenuProps["items"] = [
    /*  {
      label: (
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.antgroup.com"
        >
          1st menu item
        </a>
      ),
      key: "0",
    },
    {
      label: (
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.aliyun.com"
        >
          2nd menu item
        </a>
      ),
      key: "1",
    },
    {
      type: "divider",
    },
    {
      label: "3rd menu item（disabled）",
      key: "3",
      disabled: true,
    }, */
  ];

  return (
    <DashboardLayout>
      <div className="App-home__container">
        <div className="App-home__top">
          {navbuttons.map((button) => (
            <button
              key={button.name}
              onClick={() => handleNavButtonClick(button.queryParam)}
              className={`App-home__top__button ${
                button.queryParam === queryParam ? "active" : ""
              }`}
            >
              {button.name}
            </button>
          ))}
        </div>
        <div className="App-home__body mt-[3rem]">
          <div className="App-home__body-top">
            <h3>398 Results</h3>
            <div className="App-home__body--actions">
              <SearchInput
                value={""}
                onChange={(value) => console.log(value)}
              />
              <Dropdown menu={{ items }}>
                <div className="App-home__filter">
                  <button>Filter Property</button>
                  <div className="App-home__filter-icon">
                    <Image src={Filter} alt="filter" />
                  </div>
                </div>
              </Dropdown>
            </div>
          </div>
          <div className="App-home__body-bottom">
            <div className="App-home__body--cards">
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={true}
                linkUrl="/home/details/1"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={true}
                linkUrl="/home/details/2"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={false}
                linkUrl="/home/details/3"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={true}
                linkUrl="/home/details/4"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={true}
                linkUrl="/home/details/5"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={true}
                linkUrl="/home/details/6"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={false}
                linkUrl="/home/details/7"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={true}
                linkUrl="/home/details/8"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={false}
                linkUrl="/home/details/9"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={false}
                linkUrl="/home/details/10"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={false}
                linkUrl="/home/details/11"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={false}
                linkUrl="/home/details/12"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={false}
                linkUrl="/home/details/13"
              />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
