import { Button, Paper, Stack, Text, ThemeIcon, Title } from '@mantine/core'
import { IconShoppingBag } from '@tabler/icons-react'
import { useOrderWizard } from './OrderWizardContext'

export function StepCompleted() {
  const { setActive } = useOrderWizard()

  return (
    <Paper p="xl" radius="md" withBorder mt="md">
      <Stack align="center" gap="md">
        <ThemeIcon size={64} radius="xl" color="teal">
          <IconShoppingBag size={36} />
        </ThemeIcon>
        <Title order={3}>Köszönjük a rendelést!</Title>
        <Text c="dimmed" ta="center">
          (Konzolra kiírva)
        </Text>
        <Button variant="light" onClick={() => setActive(0)}>
          Új rendelés
        </Button>
      </Stack>
    </Paper>
  )
}
