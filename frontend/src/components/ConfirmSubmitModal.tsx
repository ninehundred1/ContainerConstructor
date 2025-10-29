import { Modal } from './Modal';
import { useState, useEffect } from 'react';
import { formatPrice } from '../utils/format';

interface ConfirmSubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (comments: string, rentalStart: string, rentalEnd: string) => void;
  userEmail: string;
  dailyTotal: number;
  initialComments?: string;
}

export const ConfirmSubmitModal = ({ isOpen, onClose, onConfirm, userEmail, dailyTotal, initialComments = '' }: ConfirmSubmitModalProps) => {
  const [comments, setComments] = useState(initialComments);
  const [rentalStart, setRentalStart] = useState('');
  const [rentalEnd, setRentalEnd] = useState('');
  const [days, setDays] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    if (rentalStart && rentalEnd) {
      const start = new Date(rentalStart);
      const end = new Date(rentalEnd);
      const diffTime = end.getTime() - start.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays > 0) {
        setDays(diffDays);
        setTotalPrice(dailyTotal * diffDays);
      } else {
        setDays(0);
        setTotalPrice(0);
      }
    } else {
      setDays(0);
      setTotalPrice(0);
    }
  }, [rentalStart, rentalEnd, dailyTotal]);

  const handleConfirm = () => {
    if (!rentalStart || !rentalEnd) {
      alert('Please select rental start and end dates');
      return;
    }
    onConfirm(comments, rentalStart, rentalEnd);
    setComments('');
    setRentalStart('');
    setRentalEnd('');
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Send Build for Review?">
      <div className="space-y-4">
        <p className="text-gray-300">
          We will contact you on <span className="font-semibold text-white">{userEmail}</span> with any feedback from our side and how to move forward.
        </p>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Rental Start Date:
            </label>
            <input
              type="date"
              value={rentalStart}
              onChange={(e) => setRentalStart(e.target.value)}
              min={today}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Rental End Date:
            </label>
            <input
              type="date"
              value={rentalEnd}
              onChange={(e) => setRentalEnd(e.target.value)}
              min={rentalStart || today}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {days > 0 && (
          <div className="p-3 bg-green-600/10 border border-green-600/30 rounded">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-300">
                {days} day{days !== 1 ? 's' : ''} × ${formatPrice(dailyTotal)}/day
              </span>
              <span className="text-lg font-bold text-green-400">
                Total: ${formatPrice(totalPrice)}
              </span>
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Please add additional comments, wishes, and questions:
          </label>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none resize-none"
            rows={4}
            placeholder="Enter any additional details..."
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            onClick={handleConfirm}
            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors font-medium"
          >
            Submit for Review
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </Modal>
  );
};
