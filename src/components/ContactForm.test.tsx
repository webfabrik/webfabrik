import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { ContactForm } from './ContactForm';

describe('ContactForm', () => {
    beforeEach(() => {
        globalThis.fetch = vi.fn() as any;
    });

    it('renders correctly', () => {
        render(<ContactForm />);
        expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
    });

    it('submits the form successfully', async () => {
        (globalThis.fetch as any).mockResolvedValueOnce({
            ok: true,
            json: async () => ({}),
        });

        render(<ContactForm />);

        fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });
        fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Hello there' } });

        fireEvent.click(screen.getByRole('button', { name: /send message/i }));

        expect(screen.getByRole('button', { name: /sending/i })).toBeInTheDocument();

        await waitFor(() => {
            expect(screen.getByText(/message sent/i)).toBeInTheDocument();
        });

        expect(globalThis.fetch).toHaveBeenCalledWith('/.netlify/functions/send-email', expect.objectContaining({
            method: 'POST',
            body: JSON.stringify({
                name: 'John Doe',
                email: 'john@example.com',
                message: 'Hello there',
            }),
        }));
    });

    it('handles submission error', async () => {
        (globalThis.fetch as any).mockResolvedValueOnce({
            ok: false,
        });

        render(<ContactForm />);

        fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });
        fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Hello there' } });

        fireEvent.click(screen.getByRole('button', { name: /send message/i }));

        await waitFor(() => {
            expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
        });
    });
});
