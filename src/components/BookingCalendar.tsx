import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';

interface BookingCalendarProps {
  show: boolean;
  selectedPackage: string;
  onClose: () => void;
  astrologerPhone: string;
  whatsappNumber: string;
}

export function BookingCalendar({ show, selectedPackage, onClose, astrologerPhone, whatsappNumber }: BookingCalendarProps) {
  if (!show) return null;

  return (
    <section className="py-20 bg-celestial-dark">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-3xl md:text-5xl font-bold text-center mb-8 text-white text-glow"
        >
          Book Your Consultation
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pricing-card p-8 rounded-xl text-center"
        >
          <h3 className="text-2xl font-semibold mb-6 text-celestial-dark">
            {selectedPackage}
          </h3>
          
          <div className="mb-8">
            <p className="text-celestial-dark/80 mb-6 text-lg">
              To book your consultation, please contact the astrologer directly:
            </p>
            
            <div className="bg-gradient-cosmic/10 rounded-lg p-6 mb-6">
              <div className="flex items-center justify-center mb-4">
                <Phone className="w-8 h-8 text-celestial-dark mr-3" />
                <span className="text-2xl font-bold text-celestial-dark">
                  {astrologerPhone}
                </span>
              </div>
              <p className="text-celestial-dark/70 text-sm">
                Available: 9:00 AM - 8:00 PM (Monday to Saturday)
              </p>
            </div>

            <p className="text-celestial-dark/70 text-sm mb-6">
              When calling, please mention:
            </p>
            <ul className="text-left text-celestial-dark/80 space-y-2 max-w-md mx-auto mb-8">
              <li>• Selected package: <strong>{selectedPackage}</strong></li>
              <li>• Your preferred date and time</li>
              <li>• Your contact information</li>
            </ul>
          </div>

          <div className="flex space-x-4">
            <motion.a
              href={`tel:${astrologerPhone}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 px-8 py-4 bg-gradient-cosmic rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Now
            </motion.a>
            <motion.a
              href={`https://wa.me/${whatsappNumber}?text=Hi! I would like to book a ${selectedPackage} consultation.`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 px-8 py-4 bg-green-600 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp
            </motion.a>
          </div>
          
          <motion.button
            type="button"
            onClick={onClose}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-4 px-8 py-3 border border-celestial-dark/20 rounded-lg text-celestial-dark font-semibold hover:border-celestial-dark/60 transition-all"
          >
            Close
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}