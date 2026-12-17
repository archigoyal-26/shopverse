import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { FiAlertCircle, FiLock, FiShoppingCart } from 'react-icons/fi';
import EmptyState from '@/shared/components/EmptyState';
import ErrorState from '@/shared/components/ErrorState';
import FormField from '@/shared/components/FormField';
import PageHeader from '@/shared/components/PageHeader';
import Spinner from '@/shared/components/Spinner';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useCartDetails } from '@/features/cart/hooks/useCartDetails';
import OrderSummary from '@/features/cart/components/OrderSummary';
import { useAddresses } from '@/features/profile/hooks/useAddresses';
import { usePlaceOrder } from '../hooks/usePlaceOrder';
import AddressSelector from '../components/AddressSelector';
import PaymentSelector from '../components/PaymentSelector';
import { formatCurrency } from '@/shared/utils/format';

function Section({ step, title, children }) {
  return (
    <section className="card p-6">
      <h2 className="mb-4 flex items-center gap-3 text-lg font-bold">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-sm text-white">{step}</span>{title}
      </h2>
      {children}
    </section>
  );
}

export default function CheckoutPage() {
  const { user } = useAuth();
  const { lines, loadedLines, totals, coupon, isEmpty, isLoading, isError, retry } = useCartDetails();
  const { addresses, defaultAddress } = useAddresses();
  const { addressId, paymentMethod, paymentOutcome } = useSelector((s) => s.checkout);
  const placeOrder = usePlaceOrder();
  const [addressError, setAddressError] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { email: user?.email || '', phone: user?.phone || '', notes: '' },
  });

  const selectedAddress = addresses.find((a) => a.id === addressId) || defaultAddress;

  if (isEmpty && !placeOrder.isSuccess) {
    return (
      <div className="container-page py-12">
        <EmptyState icon={FiShoppingCart} title="Nothing to check out" description="Your cart is empty." action={<Link to="/shop" className="btn btn-primary">Browse products</Link>} />
      </div>
    );
  }
  if (isError) return <div className="container-page py-12"><ErrorState message="We couldn’t load your cart items." onRetry={retry} /></div>;

  const onSubmit = (contact) => {
    if (!selectedAddress) {
      setAddressError('Please add or select a shipping address.');
      return;
    }
    setAddressError('');
    placeOrder.mutate({
      userId: user.id,
      items: loadedLines.map(({ product, quantity }) => ({
        id: product.id, title: product.title, thumbnail: product.thumbnail,
        price: product.price, discountPercentage: product.discountPercentage, quantity,
      })),
      totals,
      coupon,
      address: selectedAddress,
      contact,
      paymentMethod,
      paymentOutcome,
    });
  };

  const cls = (n) => `input ${errors[n] ? 'input-error' : ''}`;

  return (
    <div className="container-page py-8">
      <PageHeader title="Checkout" subtitle="Review your details and place your (demo) order" />
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Section step="1" title="Contact information">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Email" htmlFor="c-email" error={errors.email?.message}>
                <input id="c-email" type="email" className={cls('email')} {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
              </FormField>
              <FormField label="Phone" htmlFor="c-phone" error={errors.phone?.message}>
                <input id="c-phone" className={cls('phone')} {...register('phone', { required: 'Phone is required', pattern: { value: /^[+\d][\d\s().-]{5,}$/, message: 'Enter a valid phone number' } })} />
              </FormField>
            </div>
            <FormField label="Order notes (optional)" htmlFor="c-notes" className="mt-4" error={errors.notes?.message}>
              <textarea id="c-notes" rows={2} maxLength={200} className="input" placeholder="Delivery instructions…" {...register('notes', { maxLength: { value: 200, message: 'Max 200 characters' } })} />
            </FormField>
          </Section>

          <Section step="2" title="Shipping address">
            <AddressSelector selectedId={selectedAddress?.id} error={addressError} />
          </Section>

          <Section step="3" title="Payment method">
            <PaymentSelector />
          </Section>
        </div>

        <OrderSummary totals={totals} lines={lines}>
          {placeOrder.isError && (
            <div role="alert" className="mb-4 flex gap-2 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
              <FiAlertCircle className="mt-0.5 shrink-0" /><span><strong>Payment failed.</strong> {placeOrder.error.message}</span>
            </div>
          )}
          <button type="submit" disabled={placeOrder.isPending || isLoading || totals.itemCount === 0} className="btn btn-primary w-full !py-3.5 !text-base">
            {placeOrder.isPending ? <><Spinner className="h-4 w-4" /> Processing payment…</> : <><FiLock /> {placeOrder.isError ? 'Retry' : 'Place order'} · {formatCurrency(totals.total)}</>}
          </button>
          <p className="mt-3 text-center text-xs text-slate-400">Demo only - no real payment or order is created.</p>
        </OrderSummary>
      </form>
    </div>
  );
}
