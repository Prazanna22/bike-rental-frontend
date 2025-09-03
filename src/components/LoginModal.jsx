// components/LoginModal.jsx
import React from 'react';
import Modal from 'react-modal';

Modal.setAppElement('#root'); // Required for accessibility

export const LoginModal = ({ isOpen, onRequestClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className="bg-white p-6 rounded-md shadow-lg max-w-md mx-auto mt-20"
      overlayClassName="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-start z-50"
    >
      <h2 className="text-xl font-bold mb-4">Login Required</h2>
      <p className="mb-4">Please log in or sign up to proceed with booking.</p>

      <div className="flex justify-end gap-4">
        <button
          className="bg-gray-300 px-4 py-2 rounded"
          onClick={onRequestClose}
        >
          Cancel
        </button>
        <button
          className="border-2 border-[#FC4100] text-black px-4 py-2 rounded"
          onClick={() => {
            onRequestClose();
            window.location.href = '/login'; // Or open inline login form
          }}
        >
          Login / Sign Up
        </button>
      </div>
    </Modal>
  );
};
