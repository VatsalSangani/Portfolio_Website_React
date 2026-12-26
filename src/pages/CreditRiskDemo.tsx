import React, { useState } from 'react';

const API_URL =
  `${import.meta.env.VITE_CREDIT_RISK_MODELLING_API_URL}/predict`;

const CreditRiskDemo: React.FC = () => {
  /* --------- local state --------- */
  const [form, setForm] = useState({
    person_age: 30,
    person_income: 50000,
    person_emp_length: 5,
    loan_amnt: 10000,
    loan_int_rate: 10,
    cb_person_cred_hist_length: 5,
    home_ownership: 'OWN',          // dropdown
    loan_intent: 'EDUCATION',       // dropdown
    loan_grade: 'C',                // dropdown
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] =
    useState<{ prediction: number; probability: number } | null>(null);

  /* --------- handlers --------- */
  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]:
        name.startsWith('person_') ||
        name.startsWith('loan_') ||
        name.startsWith('cb_')
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    /* --- one-hot encode categorical fields --- */
    const payload = {
      /* numeric fields */
      person_age: form.person_age,
      person_income: form.person_income,
      person_emp_length: form.person_emp_length,
      loan_amnt: form.loan_amnt,
      loan_int_rate: form.loan_int_rate,
      cb_person_cred_hist_length: form.cb_person_cred_hist_length,

      /* home ownership */
      person_home_ownership_OWN: form.home_ownership === 'OWN' ? 1 : 0,
      person_home_ownership_RENT: form.home_ownership === 'RENT' ? 1 : 0,
      person_home_ownership_OTHER: form.home_ownership === 'OTHER' ? 1 : 0,

      /* intent */
      loan_intent_HOMEIMPROVEMENT:
        form.loan_intent === 'HOMEIMPROVEMENT' ? 1 : 0,
      loan_intent_EDUCATION: form.loan_intent === 'EDUCATION' ? 1 : 0,
      loan_intent_MEDICAL: form.loan_intent === 'MEDICAL' ? 1 : 0,
      loan_intent_PERSONAL: form.loan_intent === 'PERSONAL' ? 1 : 0,
      loan_intent_VENTURE: form.loan_intent === 'VENTURE' ? 1 : 0,

      /* grade */
      loan_grade_C: form.loan_grade === 'C' ? 1 : 0,
      loan_grade_D: form.loan_grade === 'D' ? 1 : 0,
      loan_grade_E: form.loan_grade === 'E' ? 1 : 0,
      loan_grade_F: form.loan_grade === 'F' ? 1 : 0,
      loan_grade_G: form.loan_grade === 'G' ? 1 : 0,
    };

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`API ${res.status}`);
      setResult(await res.json());
    } catch (err) {
      console.error(err);
      alert('Prediction failed. Check console / API.');
    } finally {
      setLoading(false);
    }
  };

  /* --------- reusable field components --------- */
  const inputCls =
    'w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 ' +
    'border-gray-300 text-gray-800 bg-white ' +
    'dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 ' +
    'focus:ring-primary-500';

  const labelCls =
    'block mb-1 text-sm font-medium text-gray-700 dark:text-gray-200';

  const Input = ({
    name,
    label,
    step = 'any',
  }: {
    name: keyof typeof form;
    label: string;
    step?: string;
  }) => (
    <div>
      <label htmlFor={name} className={labelCls}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type="number"
        step={step}
        value={form[name] as number}
        onChange={onChange}
        className={inputCls}
      />
    </div>
  );

  const Select = ({
    name,
    label,
    options,
  }: {
    name: keyof typeof form;
    label: string;
    options: string[];
  }) => (
    <div>
      <label htmlFor={name} className={labelCls}>
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={form[name] as string}
        onChange={onChange}
        className={inputCls}
      >
        {options.map(opt => (
          <option key={opt} value={opt}>
            {opt.charAt(0) + opt.slice(1).toLowerCase()}
          </option>
        ))}
      </select>
    </div>
  );

  /* --------- render --------- */
  return (
    <section className="container-custom py-16">
      <h1 className="mb-10 text-center text-3xl font-bold">
        Try the Credit Risk Predictor
      </h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Input name="person_age" label="Age" />
          <Input name="person_income" label="Annual Income (USD)" />
          <Input name="person_emp_length" label="Employment Length (years)" />
          <Input name="loan_amnt" label="Loan Amount (USD)" />
          <Input name="loan_int_rate" label="Interest Rate (%)" step="0.01" />
          <Input
            name="cb_person_cred_hist_length"
            label="Credit History Length"
          />

          <Select
            name="home_ownership"
            label="Home Ownership"
            options={['OWN', 'RENT', 'OTHER']}
          />

          <Select
            name="loan_intent"
            label="Loan Purpose"
            options={[
              'EDUCATION',
              'HOMEIMPROVEMENT',
              'MEDICAL',
              'PERSONAL',
              'VENTURE',
            ]}
          />

          <Select
            name="loan_grade"
            label="Loan Grade"
            options={['C', 'D', 'E', 'F', 'G']}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full md:w-auto"
        >
          {loading ? 'Predicting…' : 'Predict'}
        </button>
      </form>

      {result && (
        <div className="mt-10 rounded-md bg-gray-100 p-6 text-center dark:bg-gray-800">
          <p className="text-lg text-gray-800 dark:text-gray-200">
            <strong>Probability of Default:</strong>{' '}
            {(result.probability * 100).toFixed(2)}%
          </p>
          <p className="mt-2 text-xl font-semibold">
            {result.prediction === 1 ? '❌ High Risk' : '✅ Likely Safe'}
          </p>
        </div>
      )}
    </section>
  );
};

export default CreditRiskDemo;
