import React from 'react';

const IrrigationPlan = ({ plan, onGenerate, loading }) => {
  return (
    <div>
      {loading ? (
        <button className="btn btn-primary" onClick={onGenerate}>
          Generate AI Plan
        </button>
      ) : (
        <div>
          <p><strong>Plan:</strong> {plan.plan}</p>
          <p><strong>Confidence:</strong> {(plan.confidence * 100).toFixed(2)}%</p>
          <p><strong>Reasoning:</strong> {plan.reasoning}</p>
          <button className="btn btn-secondary mt-3" onClick={onGenerate}>
            Regenerate Plan
          </button>
        </div>
      )}
    </div>
  );
};

export default IrrigationPlan;
