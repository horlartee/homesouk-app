import DashboardLayout from "@/layouts/DashboardLayout";
import Image from "next/image";
import { ProfileImage } from "../../../public";
import Link from "next/link";
import { Subtitle, PasswordCheck } from "iconsax-react";

const Profile = () => {
  return (
    <DashboardLayout>
      <div className="App__profile">
        <div className="App__profile-header">
          <Image
            src={ProfileImage}
            alt="profile-image"
            width={100}
            height={100}
            style={{
              borderRadius: "50%",
            }}
          />
          <h2>Benard Goodluck</h2>
          <p>benardgoodluck@gmail.com</p>
          <Link href="/profile/edit">
            <button>EDIT PROFILE</button>
          </Link>
        </div>
        <div className="App__profile-actions">
          <Link href="/profile/password">
            <span>
              <PasswordCheck variant="Bold" color="#fff" />
            </span>
            Reset Password
          </Link>
          <Link href="/subscription">
            <span>
              <Subtitle variant="Bold" color="#fff" />
            </span>
            My Subscription
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
