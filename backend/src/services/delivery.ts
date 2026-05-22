// Calculate delivery fee based on distance
export const calculateDeliveryFee = (lat: number, lng: number): number => {
  // Assuming restaurant is at specific coordinates
  const restaurantLat = 28.6139;
  const restaurantLng = 77.209;

  const R = 6371; // Earth's radius in km
  const dLat = ((lat - restaurantLat) * Math.PI) / 180;
  const dLng = ((lng - restaurantLng) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((restaurantLat * Math.PI) / 180) *
      Math.cos((lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  // Base fee + distance-based fee
  const baseFee = 40;
  const perKmFee = 8;
  const fee = baseFee + distance * perKmFee;

  return Math.round(fee);
};

// Calculate ETA
export const calculateETA = (distance: number): Date => {
  const avgSpeed = 30; // km/h
  const timeInMinutes = (distance / avgSpeed) * 60 + 30; // +30 mins prep time
  return new Date(Date.now() + timeInMinutes * 60000);
};
