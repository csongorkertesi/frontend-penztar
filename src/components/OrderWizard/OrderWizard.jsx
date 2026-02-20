import { Box, Stepper, Title } from '@mantine/core'
import { OrderWizardProvider, useOrderWizard } from './OrderWizardContext'
import { StepBilling } from './StepBilling'
import { StepShipping } from './StepShipping'
import { StepSummary } from './StepSummary'
import { StepCompleted } from './StepCompleted'
import { StoreModal } from './StoreModal'
import { OrderWizardNavigation } from './OrderWizardNavigation'

function OrderWizardContent() {
  const { active, setActive } = useOrderWizard()

  return (
    <Box maw={720} mx="auto" py="xl" px="md">
      <Title order={1} mb="lg" ta="center">
        Pénztár
      </Title>

      <Stepper
        active={active}
        onStepClick={setActive}
        allowNextStepsSelect={false}
        size="sm"
        color="teal"
      >
        <Stepper.Step
          label="Számlázási adatok"
          description="Név, e-mail, cím"
          allowStepSelect={active > 0}
        >
          <StepBilling />
        </Stepper.Step>

        <Stepper.Step
          label="Szállítás"
          description="Mód és átvétel helye"
          allowStepSelect={active > 1}
        >
          <StepShipping />
        </Stepper.Step>

        <Stepper.Step
          label="Összefoglaló"
          description="Ellenőrzés és véglegesítés"
          allowStepSelect
        >
          <StepSummary />
        </Stepper.Step>

        <Stepper.Completed>
          <StepCompleted />
        </Stepper.Completed>
      </Stepper>

      <OrderWizardNavigation />
      <StoreModal />
    </Box>
  )
}

export default function OrderWizard() {
  return (
    <OrderWizardProvider>
      <OrderWizardContent />
    </OrderWizardProvider>
  )
}
