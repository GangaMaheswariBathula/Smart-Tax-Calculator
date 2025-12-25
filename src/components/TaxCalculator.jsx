import { useEffect, useState } from "react";

const TaxCalculator = () => {
  const [income, setIncome] = useState("");
  const [tax, setTax] = useState(null);
  const [steps, setSteps] = useState([]);
  const [error, setError] = useState("");
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    const storedClicks = localStorage.getItem("taxClicks");
    if (storedClicks) {
      setClickCount(Number(storedClicks));
    }
  }, []);

  const calculateTax = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    localStorage.setItem("taxClicks", newCount);

    const userIncome = Number(income);

    if (!userIncome || userIncome <= 0) {
      setError("Please enter a valid annual income.");
      setTax(null);
      setSteps([]);
      return;
    }

    setError("");
    let totalTax = 0;
    let explanationSteps = [];

    /* CASE 1: Income < 2,50,000 */
    if (userIncome < 250000) {
      totalTax = 0;
      explanationSteps = [
        `Your income is ₹${userIncome}, which is less than ₹2,50,000.`,
        "Income tax is applicable only when annual income exceeds ₹2,50,000.",
        "This falls under the basic exemption limit.",
        "So, you do not need to pay any income tax."
      ];
    }

    /* CASE 2: Income = 2,50,000 */
    else if (userIncome === 250000) {
      totalTax = 0;
      explanationSteps = [
        "Your income is ₹2,50,000, which is equal to ₹2,50,000.",
        "Income tax starts only after ₹2,50,000.",
        "This falls under the basic exemption limit.",
        "So, you do not need to pay any income tax."
      ];
    }

    /* CASE 3: Income > 2,50,000 and ≤ 5,00,000 */
    else if (userIncome <= 500000) {
      const taxableAmount = userIncome - 250000;
      totalTax = taxableAmount * 0.05;

      explanationSteps = [
        `Your annual income is ₹${userIncome}.`,
        "Income up to ₹2,50,000 is tax-free.",
        `The remaining ₹${taxableAmount} is taxable.`,
        `Tax is calculated at 5% of ₹${taxableAmount}.`,
        `Tax payable = ₹${totalTax}`
      ];
    }

    /* CASE 4: Income > 5,00,000 and ≤ 10,00,000 */
    else if (userIncome <= 1000000) {
      const slab1Tax = 12500;
      const slab2Amount = userIncome - 500000;
      const slab2Tax = slab2Amount * 0.2;
      totalTax = slab1Tax + slab2Tax;

      explanationSteps = [
        `Your annual income is ₹${userIncome}.`,
        "Income up to ₹2,50,000 is tax-free.",
        "₹2,50,000 – ₹5,00,000 is taxed at 5% → ₹12,500.",
        `Remaining ₹${slab2Amount} is taxed at 20% → ₹${slab2Tax}.`,
        `Total tax payable = ₹${totalTax}`
      ];
    }

    /* CASE 5: Income > 10,00,000 */
    else {
      const slab1Tax = 12500;
      const slab2Tax = 100000;
      const slab3Amount = userIncome - 1000000;
      const slab3Tax = slab3Amount * 0.3;
      totalTax = slab1Tax + slab2Tax + slab3Tax;

      explanationSteps = [
        `Your annual income is ₹${userIncome}.`,
        "Income up to ₹2,50,000 is tax-free.",
        "₹2,50,000 – ₹5,00,000 is taxed at 5% → ₹12,500.",
        "₹5,00,000 – ₹10,00,000 is taxed at 20% → ₹1,00,000.",
        `Remaining ₹${slab3Amount} is taxed at 30% → ₹${slab3Tax}.`,
        `Total tax payable = ₹${totalTax}`
      ];
    }

    setTax(totalTax);
    setSteps(explanationSteps);
  };

  const resetCalculator = () => {
    setIncome("");
    setTax(null);
    setSteps([]);
    setError("");
  };

  return (
    <div className="container">
      <h1>Smart Tax Calculator</h1>

      <input
        type="number"
        placeholder="Enter annual income (₹)"
        value={income}
        onChange={(e) => setIncome(e.target.value)}
      />

      <div className="buttons">
        <button onClick={calculateTax}>Calculate Tax</button>
        <button className="reset" onClick={resetCalculator}>
          Reset
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {tax !== null && (
        <div className="result-card">
          <h2>Tax Payable: ₹{tax}</h2>

          <div className="explanation-box">
            <h3>How your tax is calculated</h3>
            <ul>
              {steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <p className="tracker">
        Calculate button clicked <b>{clickCount}</b> times
      </p>
    </div>
  );
};

export default TaxCalculator;
