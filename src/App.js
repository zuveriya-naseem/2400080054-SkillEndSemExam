import { useState } from "react";

export default function Form() {
  const [step, setStep] = useState(1);
  const [f, setF] = useState({ name: "", email: "" });

  return (
    <div>
      {step === 1 && (
        <>
          <input
            placeholder="Name"
            value={f.name}
            onChange={(e) => setF({ ...f, name: e.target.value })}
          /><br />
          <input
            placeholder="Email"
            value={f.email}
            onChange={(e) => setF({ ...f, email: e.target.value })}
          /><br />
          <button onClick={() => setStep(2)}>Next</button>
        </>
      )}

      {step === 2 && (
        <>
          <p>Name: {f.name}</p>
          <p>Email: {f.email}</p>
          <button onClick={() => setStep(1)}>Back</button>
          <button>Submit</button>
        </>
      )}
    </div>
  );
}
