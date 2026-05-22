import axios from 'axios';

const WHATSAPP_BUSINESS_ACCOUNT_ID = process.env.WHATSAPP_BUSINESS_ACCOUNT_ID;
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const WHATSAPP_ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;
const WHATSAPP_BUSINESS_PHONE = process.env.WHATSAPP_BUSINESS_PHONE;

interface OrderNotificationData {
  orderId: string;
  customerName: string;
  customerPhone: string;
  items: string;
  address: string;
  lat: number;
  lng: number;
  totalAmount: number;
  specialInstructions?: string;
}

export const sendOrderWhatsApp = async (data: OrderNotificationData) => {
  try {
    const message = `
🔥 NEW ORDER - KAKKE DI HATTI 🔥

📋 Order ID: ${data.orderId}
👤 Customer: ${data.customerName}
📞 Phone: ${data.customerPhone}

🍽️ Items:
${data.items}

📍 Delivery Address:
${data.address}

🗺️ Location: ${data.lat}, ${data.lng}
Google Maps: https://maps.google.com/?q=${data.lat},${data.lng}

💰 Amount: ₹${data.totalAmount}

📝 Special Instructions:
${data.specialInstructions || 'None'}

⏱️ Estimated Prep Time: 30-45 mins

#KakkeOrder #FoodTech
    `;

    const url = `https://graph.instagram.com/v18.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`;

    const payload = {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: WHATSAPP_BUSINESS_PHONE,
      type: 'text',
      text: {
        preview_url: true,
        body: message,
      },
    };

    const response = await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
    });

    console.log('✅ WhatsApp notification sent:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ WhatsApp error:', error);
  }
};

export const sendCustomerNotification = async (
  phone: string,
  message: string
) => {
  try {
    const url = `https://graph.instagram.com/v18.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`;

    const payload = {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: phone,
      type: 'text',
      text: {
        preview_url: true,
        body: message,
      },
    };

    await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('❌ Customer notification error:', error);
  }
};
