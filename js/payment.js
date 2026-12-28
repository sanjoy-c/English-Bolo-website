/* Payment integration scaffold.
   Requires a secure backend:
   POST /api/create-order { planId } -> { orderId, amount, currency, keyId, receiptName }
   POST /api/verify-payment { razorpay_order_id, razorpay_payment_id, razorpay_signature, planId }
   Backend must verify the signature using the Razorpay Key Secret and activate access only
   after verified payment/webhook. Do not put secrets or credential-generation logic in this file.
*/
document.addEventListener('DOMContentLoaded',()=>{
  const cfg=window.ENGLISH_BOLO_CONFIG||{};
  const buttons=document.querySelectorAll('.buy-button');
  const message=document.getElementById('payment-message');
  const configured=cfg.razorpayKeyId && !cfg.razorpayKeyId.startsWith('REPLACE_');
  buttons.forEach(button=>button.addEventListener('click',async()=>{
    if(!configured || !cfg.createOrderEndpoint || !cfg.verifyPaymentEndpoint || typeof Razorpay==='undefined'){
      if(message) message.textContent='অনলাইন পেমেন্ট এখনও চালু হয়নি। বিক্রেতাকে Contact পেজের মাধ্যমে যোগাযোগ করো।';
      document.querySelector('.purchase-info')?.scrollIntoView({behavior:'smooth',block:'center'});
      return;
    }
    button.disabled=true;const original=button.textContent;button.textContent='অপেক্ষা করো…';
    try{
      const orderResponse=await fetch(cfg.createOrderEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({planId:button.dataset.plan})});
      if(!orderResponse.ok) throw new Error('অর্ডার তৈরি করা যায়নি।');
      const order=await orderResponse.json();
      if(!order.orderId||!order.amount||!order.keyId) throw new Error('সার্ভার থেকে সঠিক order তথ্য পাওয়া যায়নি।');
      const checkout=new Razorpay({key:order.keyId,amount:order.amount,currency:order.currency||'INR',name:'English-Bolo',description:button.dataset.label+' · 1 year',order_id:order.orderId,prefill:order.prefill||{},theme:{color:'#087f70'},
        handler:async response=>{
          const verify=await fetch(cfg.verifyPaymentEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...response,planId:button.dataset.plan})});
          const result=await verify.json();
          if(!verify.ok||!result.verified){if(message)message.textContent='পেমেন্ট যাচাই করা যায়নি। অনুগ্রহ করে Contact পেজে payment reference-সহ যোগাযোগ করো।';return;}
          if(message)message.textContent=result.message||'পেমেন্ট যাচাই হয়েছে। login/access-এর নির্দেশ তোমাকে দেওয়া হবে।';
        },
        modal:{ondismiss:()=>{if(message)message.textContent='পেমেন্ট সম্পূর্ণ হয়নি। চাইলে আবার চেষ্টা করতে পারো।';}}
      });
      checkout.on('payment.failed',()=>{if(message)message.textContent='পেমেন্ট সম্পূর্ণ হয়নি। আবার চেষ্টা করো অথবা support-এ যোগাযোগ করো।';});
      checkout.open();
    }catch(error){if(message)message.textContent=error.message||'এই মুহূর্তে পেমেন্ট শুরু করা যাচ্ছে না।';}
    finally{button.disabled=false;button.textContent=original;}
  }));
});