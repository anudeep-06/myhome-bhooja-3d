const layouts = [
  {
    type: "3 Bed Corner",
    area: 1850,
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    facing: "North West"
  },
  {
    type: "2 Bed Classic",
    area: 1250,
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    facing: "North East"
  },
  {
    type: "2 Bed Deluxe",
    area: 1450,
    bedrooms: 2,
    bathrooms: 2,
    balconies: 2,
    facing: "South West"
  },
  {
    type: "3 Bed Premium",
    area: 2150,
    bedrooms: 3,
    bathrooms: 3,
    balconies: 3,
    facing: "South East"
  }
];

export function getApartments(floor: number) {
  return layouts.map((layout, index) => ({
    ...layout,
    id: `${floor}${String(index + 1).padStart(2, "0")}`,
    floor,
    index,
    available: (floor + index) % 4 !== 3
  }));
}

export type Apartment = ReturnType<typeof getApartments>[number];
