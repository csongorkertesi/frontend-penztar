import { Paper, Stack, TextInput } from '@mantine/core'
import { useOrderWizard } from './OrderWizardContext'

export function StepBilling() {
  const { billing, setBilling } = useOrderWizard()

  return (
    <Paper p="xl" radius="md" withBorder mt="md">
      <Stack gap="md">
        <TextInput
          label="Teljes név"
          placeholder="Kovács János"
          value={billing.name}
          onChange={(e) => setBilling((b) => ({ ...b, name: e.target.value }))}
          required
        />
        <TextInput
          label="E-mail"
          type="email"
          placeholder="janos@example.com"
          value={billing.email}
          onChange={(e) => setBilling((b) => ({ ...b, email: e.target.value }))}
          required
        />
        <TextInput
          label="Számlázási cím"
          placeholder="1234 Budapest, Példa u. 1."
          value={billing.address}
          onChange={(e) => setBilling((b) => ({ ...b, address: e.target.value }))}
          required
        />
        <TextInput
          label="Adószám (opcionális)"
          placeholder="12345678-1-42"
          value={billing.taxNumber}
          onChange={(e) => setBilling((b) => ({ ...b, taxNumber: e.target.value }))}
        />
      </Stack>
    </Paper>
  )
}
