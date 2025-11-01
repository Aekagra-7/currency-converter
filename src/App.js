import { useEffect, useState } from "react";
// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`
function App() {
  const [val, setVal] = useState(1);
  const [result, setResult] = useState("");
  const [from, setFrom] = useState("EUR");
  const [to, setTo] = useState("USD");
  const [isLoading, setIsLoading] = useState(false);
  const setCurrencyFrom = (e) => {
    setFrom(e.target.value);
  };
  const setCurrencyTo = (e) => {
    setTo(e.target.value);
  };
  // console.log(val);
  useEffect(
    function () {
      const controller = new AbortController();
      async function convertCurrency() {
        try {
          setIsLoading(true);
          const res = await fetch(
            `https://api.frankfurter.app/latest?amount=${val}&from=${from}&to=${to}`,
            { signal: controller.signal }
          );
          // console.log(res);
          if (!res.ok) {
            throw new Error(
              "Something went wrong while getting conversion rate"
            );
          }
          const data = await res.json();
          console.log(data.rates);
          setResult(data.rates[to]);
          setIsLoading(false);
        } catch (err) {
          if (err.name !== "AbortError") {
            console.log(err);
            setResult("");
          }
        }
      }

      if (from === to) {
        return setResult(val);
      }
      convertCurrency();
    },
    [val, from, to]
  );
  return (
    <div className="App">
      <form>
        <CurrencyVal curr={val} setCurr={setVal} isLoading={isLoading} />
        <Currency
          to={to}
          from={from}
          setFrom={setCurrencyFrom}
          setTo={setCurrencyTo}
          isLoading={isLoading}
        />
      </form>
      <div>
        {isLoading === true ? (
          <h1>Loading the value</h1>
        ) : (
          <label>{result}</label>
        )}
      </div>
    </div>
  );
}
function CurrencyVal({ curr, setCurr, isLoading }) {
  return (
    <input
      type="text"
      value={curr}
      onChange={(e) => {
        setCurr(e.target.value);
      }}
      disabled={isLoading}
    ></input>
  );
}
function Currency({ from, to, setFrom, setTo, isLoading }) {
  return (
    <>
      <select value={from} onChange={setFrom} disabled={isLoading}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="INR">INR</option>
      </select>
      <select value={to} onChange={setTo} disabled={isLoading}>
        <option value="EUR">EUR</option>
        <option value="USD">USD</option>
        <option value="INR">INR</option>
      </select>
    </>
  );
}

export default App;
