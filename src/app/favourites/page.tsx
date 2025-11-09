"use client";
import DashboardLayout from "@/layouts/DashboardLayout";
import { HouseImage, ProfileImage, Pricetag } from "../../../public";
import Homecard from "@/components/card/Homecard";
import Image from "next/image";
import Link from "next/link";

const Favourites = () => {
  return (
    <DashboardLayout>
      <div className="App-myhome">
        <div className="App-myhome-pricealert">
          <button>
            <Image src={Pricetag} alt="pricetag" />
            Price Alerts
          </button>
        </div>
        <div className="App-myhome__body--cards">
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
            isReadytoMove={false}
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
            isReadytoMove={false}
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
            isReadytoMove={false}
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
            isReadytoMove={false}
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
            isReadytoMove={false}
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
        <div className="App-myhome-return">
          <Link href="/">
            <button>Explore Homes</button>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Favourites;
