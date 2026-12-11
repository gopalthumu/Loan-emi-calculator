import React, { useState } from 'react';

const EmiCalculator = () => {
  const [principal, setPrincipal] = useState('500000');
  const [annualRate, setAnnualRate] = useState('8.5');
  const [tenure, setTenure] = useState('5');
  const [tenureType, setTenureType] = useState('years'); // 'years' or 'months'

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

  const formatINR = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(value);
  };

  const validateInputs = () => {
    const newErrors = {};
    const p = parseFloat(principal);
    const r = parseFloat(annualRate);
    const t = parseInt(tenure, 10);
    const totalMonths = tenureType === 'years' ? t * 12 : t;

    if (!principal || isNaN(p) || p < 1000 || p > 100000000) {
      newErrors.principal = 'Enter an amount between ₹1,000 and ₹10 Crore.';
    }

    if (!annualRate || isNaN(r) || r < 0.1 || r > 50) {
      newErrors.annualRate = 'Enter an interest rate between 0.1% and 50%.';
    }

    if (!tenure || isNaN(t) || totalMonths < 1 || totalMonths > 480) {
      newErrors.tenure = 'Tenure must be between 1 month and 40 years (480 months).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCalculate = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validateInputs()) {
      setResult(null);
      return;
    }

    const tenureMonths =
      tenureType === 'years' ? parseInt(tenure, 10) * 12 : parseInt(tenure, 10);

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/emi/calculate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          principal: parseFloat(principal),
          annualRate: parseFloat(annualRate),
          tenureMonths,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (typeof data === 'object') {
          setErrors((prev) => ({
            ...prev,
            principal: data.principal || prev.principal,
            annualRate: data.annualRate || prev.annualRate,
            tenure: data.tenureMonths || prev.tenure,
          }));
        } else {
          setServerError('Invalid input provided.');
        }
        setResult(null);
      } else {
        setResult(data);
      }
    } catch (err) {
      setServerError('Unable to connect to the server. Ensure Spring Boot is running on port 8080.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="calculator-card">
      <h2>Simple Loan EMI Calculator</h2>
      <form onSubmit={handleCalculate} noValidate>
        <div className="form-group">
          <label htmlFor="principal">Loan Amount (₹)</label>
          <input
            id="principal"
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            placeholder="e.g., 500000"
          />
          {errors.principal && <span className="error-text">{errors.principal}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="annualRate">Annual Interest Rate (%)</label>
          <input
            id="annualRate"
            type="number"
            step="0.1"
            value={annualRate}
            onChange={(e) => setAnnualRate(e.target.value)}
            placeholder="e.g., 8.5"
          />
          {errors.annualRate && <span className="error-text">{errors.annualRate}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="tenure">Loan Tenure</label>
          <div className="tenure-input-group">
            <input
              id="tenure"
              type="number"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              placeholder="e.g., 5"
            />
            <select
              value={tenureType}
              onChange={(e) => setTenureType(e.target.value)}
              aria-label="Tenure Unit"
            >
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
          {errors.tenure && <span className="error-text">{errors.tenure}</span>}
        </div>

        <button type="submit" className="btn-calculate" disabled={loading}>
          {loading ? 'Calculating...' : 'Calculate EMI'}
        </button>
      </form>

      {serverError && <div className="server-error">{serverError}</div>}

      {result && (
        <div className="results-box">
          <div className="result-item highlight">
            <span>Monthly EMI</span>
            <strong>{formatINR(result.monthlyEmi)}</strong>
          </div>
          <div className="result-item">
            <span>Total Interest Payable</span>
            <strong>{formatINR(result.totalInterest)}</strong>
          </div>
          <div className="result-item">
            <span>Total Payment (Principal + Interest)</span>
            <strong>{formatINR(result.totalPayment)}</strong>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmiCalculator;
