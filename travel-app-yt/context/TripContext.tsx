// context/TripContext.tsx
import React, { createContext, useContext, useState } from "react";

export type Trip = {
  expenses: never[];
  _id: any;
  tripName: string;
  itinerary: never[];
  background: string;
  placesToVisit: never[];
  id: string;
  location: string;
  startDate?: string;
  endDate?: string;
  image?: string;
  places: string[];
};

type TripContextType = {
  trips: Trip[];
  addTrip: (trip: Trip) => void;
};

const TripContext = createContext<TripContextType>({
  trips: [],
  addTrip: () => {},
});

export const TripProvider = ({ children }: { children: React.ReactNode }) => {
  const [trips, setTrips] = useState<Trip[]>([]);

  const addTrip = (trip: Trip) => {
    setTrips((prev) => [trip, ...prev]);
  };

  return (
    <TripContext.Provider value={{ trips, addTrip }}>
      {children}
    </TripContext.Provider>
  );
};

export const useTrip = () => useContext(TripContext);