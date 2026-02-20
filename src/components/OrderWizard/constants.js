export const TEST_PRODUCTS = [
  { id: 1, name: 'AtmoSense PM Sensor v1', quantity: 2, price: 5999 },
  { id: 2, name: 'WeatherStation2000', quantity: 1, price: 9999 },
]

export const STORES = [
  { id: 'bp-andrassy', name: 'Budapest, Andrássy út 12', open: 'H-P 10:00-20:00', shippingFee: 0 },
  { id: 'bp-arena', name: 'Budapest, Aréna Plaza', open: 'H-V 10:00-21:00', shippingFee: 590 },
  { id: 'debrecen', name: 'Debrecen, Péterfia u. 18', open: 'H-P 9:00-18:00', shippingFee: 890 },
  { id: 'szeged', name: 'Szeged, Kárász u. 5', open: 'H-Sz 10:00-19:00', shippingFee: 790 },
]

export const DELIVERY_FEE = 590

export const initialBilling = {
  name: '',
  email: '',
  address: '',
  taxNumber: '',
}
