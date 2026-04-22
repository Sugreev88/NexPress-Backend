const { GOOGLE_MAPS_API_KEY } = process.env;
import axios from "axios";

//--calculate fare--//
export const calculateFare = async (data) => {
  const { pickupLocation, dropOffLocation, fareRules } = data;

  //fare rules
  const perKmFare = fareRules?.perKmFare || 0;
  const baseFare = fareRules?.baseFare || 0;
  const trafficSurgePerMin = fareRules?.trafficSurgePerMin;

  //fetch the route details of the trip
  const routeDetails = await getDistanceAndTraffic(
    pickupLocation,
    dropOffLocation,
  );
  const tripDistance = routeDetails?.distance || 0;
  const tripDuration = routeDetails?.durationInMin || 0;
  const totalDistanceFare = tripDistance * perKmFare;
  const trafficSurge =
    (routeDetails?.durationInTrafficInMin || 0) * trafficSurgePerMin;

  const finalFare = totalDistanceFare + trafficSurge + baseFare;
  const fareDetails = {
    fare: Number(finalFare?.toFixed(2)),
    distance: tripDistance,
    tripDuration: tripDuration,
  };
  return fareDetails;
};

//--get route details--//
const getDistanceAndTraffic = async (pickupLocation, dropOffLocation) => {
  const origins = `${pickupLocation?.pinpoint?.latitude},${pickupLocation?.pinpoint?.longitude}`;
  const destinations = `${dropOffLocation?.pinpoint?.latitude},${dropOffLocation?.pinpoint?.longitude}`;

  const url = `https://maps.googleapis.com/maps/api/distancematrix/json`;

  const response = await axios.get(url, {
    params: {
      origins,
      destinations,
      key: GOOGLE_MAPS_API_KEY,
      departure_time: "now", // to enable traffic info
    },
  });

  const data = response.data;
  if (data.status !== "OK") {
    throw new Error("Error from Google API: " + data.status);
  }

  const element = data.rows[0].elements[0];
  if (element.status !== "OK") {
    throw new Error("No route found: " + element.status);
  }

  const distance = Math.round(element?.distance?.value / 1000);
  const duration = Math.round(element?.duration?.value / 60);
  const durationInTraffic = Math.round(
    element?.duration_in_traffic?.value / 60,
  );

  // Determine heavy traffic if traffic adds more than 20% to base time
  const timeRequiredInTraffic = durationInTraffic - duration;
  const checkTraffic = timeRequiredInTraffic > 0 ? timeRequiredInTraffic : 0;
  const totalDuration = duration + checkTraffic;
  const responseData = {
    distance: distance,
    durationInMin: duration,
    durationInTrafficInMin: checkTraffic,
    totalDuration: totalDuration,
  };

  return responseData;
};
