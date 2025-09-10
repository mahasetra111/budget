import React from 'react';

function Alert({ message }) {
  return (
    <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-lg mt-4">
      <p>{message}</p>
    </div>
  );
}

export default Alert;