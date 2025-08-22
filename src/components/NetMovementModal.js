import React from 'react';

const NetMovementModal = ({ onClose, purchases, transfersIn, transfersOut, netMovement }) => {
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
                <td>+{purchases.toLocaleString()}</td>
              </tr>
              <tr>
                <td>Transfers In</td>
                <td>+{transfersIn.toLocaleString()}</td>
              </tr>
              <tr>
                <td>Transfers Out</td>
                <td>-{transfersOut.toLocaleString()}</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th>Total Net Movement</th>
                <th>{netMovement > 0 ? '+' : ''}{netMovement.toLocaleString()}</th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default NetMovementModal;
