/** The gateway the guest picks at checkout, and the one staff are told to refund in. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gatewayLabel, parseGateway, returnPath } from '@/lib/services/payment-gateway';

test('only the two real gateways are accepted from the browser', () => {
    assert.equal(parseGateway('hdfc'), 'hdfc');
    assert.equal(parseGateway('easebuzz'), 'easebuzz');
    for (const v of ['HDFC', 'razorpay', '', null, undefined]) assert.equal(parseGateway(v), null, String(v));
});

test('each choice returns to its own route', () => {
    assert.equal(returnPath('hdfc'), '/api/payment/hdfc');
    assert.equal(returnPath('easebuzz'), '/api/payment/easebuzz');
});

test('staff see which gateway took each payment', () => {
    for (const m of ['hdfc', 'hdfc_upi', 'hdfc_card']) assert.equal(gatewayLabel(m), 'HDFC', m);
    for (const m of ['easebuzz', 'Easebuzz']) assert.equal(gatewayLabel(m), 'Easebuzz', m);
});
