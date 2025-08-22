import React from 'react';

const NetMovementModal = ({ onClose }) => {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Net Movement Details</h2>
          <button onClick={onClose} className="modal-close-btn">&times;</button>
        </div>
        <div className="modal-body">
          <table className="data-table">
            <thead>
              <tr>
                <th>Movement Type</th>
                <th>Quantity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Purchases</td>
                <td>+5,000</td>
              </tr>
              <tr>
                <td>Transfers In</td>
                <td>+500</td>
              </tr>
              <tr>
                <td>Transfers Out</td>
                <td>-2,000</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th>Total Net Movement</th>
                <th>+3,500</th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default NetMovementModal;
