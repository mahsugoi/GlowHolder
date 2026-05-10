/**
 * GlowHolder Configuration
 * Centralized configuration for WhatsApp links and contact information
 */

const CONFIG = {
  whatsapp: {
    phone: '6281234567890',
    defaultMessage: 'Halo GlowHolder, saya tertarik dengan produk lampunya! Boleh minta info lebih lanjut?',
    getLink: function(customMessage = null) {
      const message = customMessage || this.defaultMessage;
      const encodedMessage = encodeURIComponent(message);
      return `https://wa.me/${this.phone}?text=${encodedMessage}`;
    }
  },
  business: {
    name: 'GlowHolder',
    tagline: 'Warm light for quiet moments',
    operatingHours: 'Senin–Sabtu 08.00–21.00 WIB'
  }
};