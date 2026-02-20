import { Box, Button, Paper, Radio, Stack, Text } from '@mantine/core'
import { IconMapPin } from '@tabler/icons-react'
import { useOrderWizard } from './OrderWizardContext'

export function StepShipping() {
  const {
    shippingMethod,
    setShippingMethod,
    selectedStore,
    setStoreModalOpen,
    DELIVERY_FEE,
  } = useOrderWizard()

  return (
    <Paper p="xl" radius="md" withBorder mt="md">
      <Stack gap="lg">
        <Radio.Group
          label="Szállítási mód"
          value={shippingMethod}
          onChange={setShippingMethod}
          description="Válaszd ki a szállítás vagy az üzleti átvétel módot"
        >
          <Stack gap="xs" mt="xs">
            <Radio value="delivery" label={`Házhozszállítás (+ ${DELIVERY_FEE} Ft)`} />
            <Radio
              value="pickup"
              label={
                selectedStore
                  ? `Üzletben átvétel${selectedStore.shippingFee ? ` (+ ${selectedStore.shippingFee} Ft)` : ' (ingyenes)'}`
                  : 'Üzletben átvétel (válassz üzletet a díjért)'
              }
            />
          </Stack>
        </Radio.Group>

        {shippingMethod === 'pickup' && (
          <Box>
            <Text size="sm" fw={500} mb="xs" component="label">
              Átvétele üzlet
            </Text>
            <Button
              variant="light"
              leftSection={<IconMapPin size={18} />}
              onClick={() => setStoreModalOpen(true)}
              fullWidth
            >
              {selectedStore ? selectedStore.name : 'Üzlet kiválasztása'}
            </Button>
          </Box>
        )}
      </Stack>
    </Paper>
  )
}
