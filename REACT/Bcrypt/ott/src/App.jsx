const env = import.meta.env;
import axios from "axios";
import { useState } from "react";
axios.defaults.baseURL = env.VITE_SERVER;

const App = () => {
  const [message, setmessage] = useState("Your Encrypted String Goes Here");

  const generate = async (e) => {
    e.preventDefault();
    try {
      const form = e.target;
      const payload = {
        data: form[0].value,
      };
      const { data } = await axios.post("/", payload);
      // console.log(data);
      setmessage(data.data);
    } catch (err) {
      alert(err.response ? err.response.data.message : err.message);
    }
  };

  const ResetBtn = () => {
    try {
      const form = document.getElementById("form");
      setmessage("Your Encrypted String Goes Here");
      form.reset();
    } catch (err) {
      alert(err.response ? err.response.data.message : err.message);
    }
  };
  return (
    <div className="bg-gray-300 h-screen flex justify-center items-center">
      <div className="bg-white p-8 shadow-lg w-[400px] rounded-xl space-y-6">
        <h1 className="text-2xl font-semibold">Bcrypt Generator</h1>
        <form className="flex flex-col gap-4" onSubmit={generate} id="form">
          <input
            name="data"
            placeholder="Enter String Here"
            className="border p-3 rounded border-gray-300"
            required
          />
          <div className="space-x-2">
            <button className="bg-indigo-600 py-3 px-8 text-white rounded w-fit">
              Generate
            </button>
            <button
              type="button"
              onClick={ResetBtn}
              className="bg-rose-600 py-3 px-8 text-white rounded w-fit"
            >
              Reset
            </button>
          </div>
        </form>

        <div className="bg-green-500 p-3 text-white break-all" id="result">
          {message}
        </div>
      </div>
    </div>
  );
};

export default App;
