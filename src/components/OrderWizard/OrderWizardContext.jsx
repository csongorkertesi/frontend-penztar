import { createContext, useContext, useState, useCallback, useMemo } from 'react'
import {
  TEST_PRODUCTS,
  STORES,
  DELIVERY_FEE,
  initialBilling as initialBillingConst,
} from './constants'

const OrderWizardContext = createContext(null)

export function OrderWizardProvider({ children }) {
  const [active, setActive] = useState(0)
  const [billing, setBilling] = useState(initialBillingConst)
  const [shippingMethod, setShippingMethod] = useState('delivery')
  const [selectedStore, setSelectedStore] = useState(null)
  const [storeModalOpen, setStoreModalOpen] = useState(false)

  const nextStep = useCallback(() => setActive((a) => Math.min(a + 1, 2)), [])
  const prevStep = useCallback(() => setActive((a) => Math.max(a - 1, 0)), [])

  const setStoreModalOpenState = useCallback((open) => setStoreModalOpen(open), [])

  const handleStoreSelect = useCallback((store) => {
    setSelectedStore(store)
    setStoreModalOpen(false)
  }, [])

  const handleFinalize = useCallback(() => {
    const order = {
      products: TEST_PRODUCTS,
      billing,
      shipping: {
        method: shippingMethod,
        ...(shippingMethod === 'pickup' &&
          selectedStore && {
            store: selectedStore,
          }),
      },
    }
    console.log('Rendelés véglegesítve:', order)
    setActive(3)
  }, [billing, shippingMethod, selectedStore])

  const canProceedStep1 =
    billing.name.trim() && billing.email.trim() && billing.address.trim() // he
  const canProceedStep2 =
    shippingMethod === 'delivery' || (shippingMethod === 'pickup' && selectedStore)

  const value = useMemo(
    () => ({
      active,
      setActive,
      billing,
      setBilling,
      shippingMethod,
      setShippingMethod,
      selectedStore,
      storeModalOpen,
      setStoreModalOpen: setStoreModalOpenState,
      nextStep,
      prevStep,
      handleStoreSelect,
      handleFinalize,
      canProceedStep1,
      canProceedStep2,
      TEST_PRODUCTS,
      STORES,
      DELIVERY_FEE,
      initialBilling: initialBillingConst,
    }),
    [
      active,
      billing,
      shippingMethod,
      selectedStore,
      storeModalOpen,
      setStoreModalOpenState,
      nextStep,
      prevStep,
      handleStoreSelect,
      handleFinalize,
      canProceedStep1,
      canProceedStep2,
    ]
  )

  return (
    <OrderWizardContext.Provider value={value}>
      {children}
    </OrderWizardContext.Provider>
  )
}

export function useOrderWizard() {
  const ctx = useContext(OrderWizardContext)
  if (!ctx) {
    throw new Error('Context not found')
  }
  return ctx
}
