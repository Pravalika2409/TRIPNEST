// All listings are made-up sample data. Prices are in US dollars.
// "qty" says what the price is multiplied by.
export const services = {
  flights: {
    label: "Flights", unit: "per person", qty: ["Passengers"],
    items: [
      { id: "f1", name: "Demo Air 101", place: "Hyderabad to Goa", price: 45, rating: 4.2, info: "06:30 - 07:45" },
      { id: "f2", name: "Sample Jet 214", place: "Hyderabad to Goa", price: 55, rating: 4.5, info: "17:10 - 18:25" },
      { id: "f3", name: "Demo Air 330", place: "Hyderabad to Delhi", price: 70, rating: 4.1, info: "09:00 - 11:15" },
    ],
  },
  stays: {
    label: "Stays", unit: "per room per night", qty: ["Nights", "Rooms"],
    items: [
      { id: "s1", name: "Sea Breeze Stay", place: "Goa", price: 34, rating: 4.3, info: "Breakfast not included" },
      { id: "s2", name: "Palm Court", place: "Goa", price: 54, rating: 4.7, info: "Breakfast not included" },
      { id: "s3", name: "Capital Inn", place: "Delhi", price: 38, rating: 4.0, info: "Breakfast not included" },
    ],
  },
  cabs: {
    label: "Cabs", unit: "per day", qty: ["Days"],
    items: [
      { id: "c1", name: "Hatchback", place: "Goa", price: 18, rating: 4.1, info: "4 seats" },
      { id: "c2", name: "SUV", place: "Goa", price: 34, rating: 4.4, info: "7 seats" },
      { id: "c3", name: "Sedan", place: "Delhi", price: 24, rating: 4.2, info: "4 seats" },
    ],
  },
  guides: {
    label: "Tour Guides", unit: "per day", qty: ["Days"],
    items: [
      { id: "g1", name: "Heritage Walk Guide", place: "Goa", price: 15, rating: 4.6, info: "English, Hindi" },
      { id: "g2", name: "Beach and Food Guide", place: "Goa", price: 18, rating: 4.3, info: "English" },
      { id: "g3", name: "Old City Guide", place: "Delhi", price: 17, rating: 4.5, info: "English, Hindi" },
    ],
  },
};
