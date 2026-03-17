import { Form } from './Form'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'

export default {
  title: 'Example/Form',
  component: Form,
  args: {
    onSubmit: fn(),
  },
}

export const Default = {
  play: async ({ canvasElement, step }) => {
    console.log('change me to toggle HMRs')
    const canvas = within(canvasElement as HTMLElement)
    const submitBtn = canvas.getByRole('button', { name: /submit/i })

    await step('Submitting empty form surfaces errors', async () => {
      await userEvent.click(submitBtn)
      // Errors should render and be visible
      await expect(await canvas.findByText('Name is required')).toBeVisible()
      await expect(await canvas.findByText('Email is required')).toBeVisible()

      // Inputs with errors should have the "error" class (as implemented)
      await expect(canvas.getByLabelText('Name')).toHaveClass('error')
      await expect(canvas.getByLabelText('Email')).toHaveClass('error')
    })

    await step('Fixing fields clears errors and allows submit', async () => {
      await userEvent.type(canvas.getByLabelText('Name'), 'Jane Doe')
      await userEvent.type(canvas.getByLabelText('Email'), 'jane@doe.com')
      await userEvent.click(submitBtn)

      await waitFor(async () => {
        // Error messages should be gone after valid submit
        await expect(canvas.queryByText('Name is required')).toBeNull()
        await expect(canvas.queryByText('Email is required')).toBeNull()
      })
    })
  },
}
