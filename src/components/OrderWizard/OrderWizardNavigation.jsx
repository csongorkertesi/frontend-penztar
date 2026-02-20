import { Button, Group } from '@mantine/core'
import { useOrderWizard } from './OrderWizardContext'

export function OrderWizardNavigation() {
  const { active, prevStep, nextStep, canProceedStep1, canProceedStep2 } = useOrderWizard()

  if (active >= 3) return null

  return (
    <Group justify="space-between" mt="xl">
      <Button variant="default" onClick={prevStep} disabled={active === 0}>
        Vissza
      </Button>
      {active < 2 && (
        <Button
          onClick={nextStep}
          disabled={
            (active === 0 && !canProceedStep1) || (active === 1 && !canProceedStep2)
          }
        >
          Tovább
        </Button>
      )}
    </Group>
  )
}
