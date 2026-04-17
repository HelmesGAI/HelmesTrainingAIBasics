export async function processOrderWorkflow(orderId: string, repo: any, paymentSvc: any, shippingSvc: any, mailer: any, audit: any) {
  const o = await repo.get(orderId);
  if (!o) throw new Error('Not found');
  if (o.status === 'CANCELLED') throw new Error('Already cancelled');

  if (o.status === 'NEW') {
    const p = await paymentSvc.capture(o);
    if (p.ok) {
      o.status = 'PAID';
      await audit.log('payment_captured', { orderId: o.id });
    } else {
      await audit.log('payment_failed', { orderId: o.id });
      throw new Error('Payment failed');
    }
  }

  if (o.status === 'PAID') {
    const shipment = await shippingSvc.create(o);
    o.shipmentId = shipment.id;
    o.status = 'SHIPPED';
    await mailer.send(o.customerEmail, 'Your order shipped');
    await audit.log('order_shipped', { orderId: o.id, shipmentId: shipment.id });
  }

  await repo.save(o);
  return o;
}
