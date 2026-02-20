import {
  Box,
  Button,
  Divider,
  Group,
  Paper,
  Stack,
  Text,
} from '@mantine/core'
import { IconMapPin, IconShoppingBag } from '@tabler/icons-react'
import { useOrderWizard } from './OrderWizardContext'

export function StepSummary() {
  const {
    billing,
    shippingMethod,
    selectedStore,
    handleFinalize,
    TEST_PRODUCTS,
    DELIVERY_FEE,
  } = useOrderWizard()

  return (
    <Paper p="xl" radius="md" withBorder mt="md">
      <Stack gap="lg">
        <Box>
          <Text size="sm" c="dimmed" tt="uppercase" fw={600} mb="xs">
            Számlázási adatok
          </Text>
          <Text size="sm">{billing.name}</Text>
          <Text size="sm">{billing.email}</Text>
          <Text size="sm">{billing.address}</Text>
          {billing.taxNumber && (
            <Text size="sm">Adószám: {billing.taxNumber}</Text>
          )}
        </Box>
        <Divider />
        <Box>
          <Text size="sm" c="dimmed" tt="uppercase" fw={600} mb="xs">
            Szállítás
          </Text>
          {shippingMethod === 'delivery' ? (
            <Text size="sm">Házhozszállítás</Text>
          ) : (
            <Group gap="xs">
              <IconMapPin size={18} />
              <Text size="sm">{selectedStore?.name ?? '—'}</Text>
            </Group>
          )}
        </Box>
        <Divider />
        <Box>
          <Text size="sm" c="dimmed" tt="uppercase" fw={600} mb="xs">
            Termékek
          </Text>
          {TEST_PRODUCTS.map((p) => (
            <Group key={p.id} justify="space-between" mb="xs">
              <Text size="sm">
                {p.name} * {p.quantity}
              </Text>
              <Text size="sm" fw={500}>
                {(p.price * p.quantity).toLocaleString('hu-HU')} Ft
              </Text>
            </Group>
          ))}
          <Text size="sm" fw={600} ta="right">
            Összesen:{' '}
            {TEST_PRODUCTS.reduce((s, p) => s + p.price * p.quantity, 0).toLocaleString('hu-HU')} Ft
            {shippingMethod === 'delivery' && ` + ${DELIVERY_FEE} Ft szállítás`}
            {shippingMethod === 'pickup' &&
              selectedStore?.shippingFee > 0 &&
              ` + ${selectedStore.shippingFee} Ft átvételi díj`}
          </Text>
        </Box>
        <Button
          size="md"
          color="teal"
          leftSection={<IconShoppingBag size={20} />}
          onClick={handleFinalize}
          fullWidth
        >
          Rendelés véglegesítése
        </Button>
      </Stack>
    </Paper>
  )
}
