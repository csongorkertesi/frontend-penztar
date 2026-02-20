import { Button, Modal, Stack, Text } from '@mantine/core'
import { IconMapPin } from '@tabler/icons-react'
import { useOrderWizard } from './OrderWizardContext'

export function StoreModal() {
  const { storeModalOpen, setStoreModalOpen, selectedStore, handleStoreSelect, STORES } =
    useOrderWizard()

  return (
    <Modal
      opened={storeModalOpen}
      onClose={() => setStoreModalOpen(false)}
      title="Üzlet kiválasztása"
      size="md"
    >
      <Stack gap="xs">
        {STORES.map((store) => (
          <Button
            key={store.id}
            variant={selectedStore?.id === store.id ? 'filled' : 'light'}
            color="teal"
            fullWidth
            justify="flex-start"
            leftSection={<IconMapPin size={18} />}
            onClick={() => handleStoreSelect(store)}
          >
            <Stack gap={0} align="flex-start">
              <Text size="sm" fw={500}>
                {store.name}
              </Text>
              <Text size="xs" c="dimmed">
                {store.open}
              </Text>
            </Stack>
          </Button>
        ))}
      </Stack>
    </Modal>
  )
}
