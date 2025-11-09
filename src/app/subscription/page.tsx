import DashboardLayout from "@/layouts/DashboardLayout";
import Planscard from "@/components/card/Planscard";

const Subscription = () => {
  const planA = [
    "List of houses",
    "Videos and pictures",
    "Prices - sort by deals",
    "360 degree tour",
    "Street information (Coming soon)",
    "Virtual Queue (Coming soon)",
  ];
  const planB = [
    "List of houses",
    "Videos and pictures",
    "Prices - sort by deals",
    "360 degree tour",
    "Street information",
    "Land verification",
    "Alerts e.g; distress sale",
    "Videos of foundation",
  ];

  return (
    <DashboardLayout>
      <div className="App__subscription">
        <div className="App__subscription--header">
          <h2>Subscription</h2>
        </div>
        <div className="App__subscription--card mt=[2rem]">
          <Planscard
            amount={100}
            name="Gold Plan"
            description={planA}
            backgroundColor="#024959"
            subType="gold"
          />
          <Planscard
            amount={100}
            name="Platinum Plan"
            description={planB}
            backgroundColor="#F3F3F3"
            subType="platinum"
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Subscription;
