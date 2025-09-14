import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "India",
    streetAddress: "",
    city: "",
    state: "",
    postalCode: "",
    comments: false,
    candidates: false,
    offers: false,
    pushNotification: "",
  });

  function changeHandler(event) {
    const { name, value, checked, type } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function submitHandler(event){
    event.preventDefault();

    console.log(formData);
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form onSubmit={submitHandler} className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg space-y-5">
        <div>
          <label htmlFor="firstName" className="block text-gray-700 font-semibold mb-1">First Name</label>
          <input
            type="text"
            name="firstName"
            id="firstName"
            placeholder="Vedant"
            value={formData.firstName}
            onChange={changeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-gray-700 font-semibold mb-1">Last Name</label>
          <input
            type="text"
            name="lastName"
            id="lastName"
            placeholder="Jathe"
            value={formData.lastName}
            onChange={changeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-gray-700 font-semibold mb-1">Email Address</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="vedant@gmail.com"
            value={formData.email}
            onChange={changeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label htmlFor="country" className="block text-gray-700 font-semibold mb-1">Country</label>
          <select
            id="country"
            name="country"
            value={formData.country}
            onChange={changeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option>India</option>
            <option>China</option>
            <option>Mexico</option>
          </select>
        </div>
        <div>
          <label htmlFor="streetAddress" className="block text-gray-700 font-semibold mb-1">Street Address</label>
          <input
            type="text"
            name="streetAddress"
            id="streetAddress"
            placeholder="B-25C"
            value={formData.streetAddress}
            onChange={changeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label htmlFor="city" className="block text-gray-700 font-semibold mb-1">City</label>
          <input
            type="text"
            name="city"
            id="city"
            placeholder="Nagpur"
            value={formData.city}
            onChange={changeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label htmlFor="state" className="block text-gray-700 font-semibold mb-1">State</label>
          <input
            type="text"
            name="state"
            id="state"
            placeholder="Maharashtra"
            value={formData.state}
            onChange={changeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label htmlFor="postalCode" className="block text-gray-700 font-semibold mb-1">Postal Code</label>
          <input
            type="text"
            name="postalCode"
            id="postalCode"
            placeholder="440033"
            value={formData.postalCode}
            onChange={changeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <fieldset className="border border-gray-300 rounded p-4">
          <legend className="font-semibold text-gray-700">By Email</legend>
          <div className="flex items-start space-x-2 mb-2">
            <input
              id="comments"
              name="comments"
              type="checkbox"
              checked={formData.comments}
              onChange={changeHandler}
              className="mt-1"
            />
            <div>
              <label htmlFor="comments" className="font-medium">Comments</label>
              <p className="text-sm text-gray-500">Get notified when someone posts a comment on a posting.</p>
            </div>
          </div>
          <div className="flex items-start space-x-2 mb-2">
            <input
              id="candidates"
              name="candidates"
              type="checkbox"
              checked={formData.candidates}
              onChange={changeHandler}
              className="mt-1"
            />
            <div>
              <label htmlFor="candidates" className="font-medium">Candidates</label>
              <p className="text-sm text-gray-500">Get notified when a candidate applies for a job.</p>
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <input
              id="offers"
              name="offers"
              type="checkbox"
              checked={formData.offers}
              onChange={changeHandler}
              className="mt-1"
            />
            <div>
              <label htmlFor="offers" className="font-medium">Offers</label>
              <p className="text-sm text-gray-500">Get notified when someone posts a comment on a posting.</p>
            </div>
          </div>
        </fieldset>
        <fieldset className="border border-gray-300 rounded p-4">
          <legend className="font-semibold text-gray-700">Push Notifications</legend>
          <p className="text-sm text-gray-500 mb-2">These are delivered via SMS to your mobile phone.</p>
          <div className="flex items-center space-x-2 mb-2">
            <input
              type="radio"
              id="pushEveryThing"
              name="pushNotification"
              value="EveryThing"
              onChange={changeHandler}
              checked={formData.pushNotification === "EveryThing"}
            />
            <label htmlFor="pushEveryThing" className="font-medium">EveryThing</label>
          </div>
          <div className="flex items-center space-x-2 mb-2">
            <input
              type="radio"
              id="pushEmail"
              name="pushNotification"
              value="Same as Email"
              onChange={changeHandler}
              checked={formData.pushNotification === "Same as Email"}
            />
            <label htmlFor="pushEmail" className="font-medium">Same as Email</label>
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="radio"
              id="pushNothing"
              name="pushNotification"
              value="No push Notifications"
              onChange={changeHandler}
              checked={formData.pushNotification === "No push Notifications"}
            />
            <label htmlFor="pushNothing" className="font-medium">No push Notifications</label>
          </div>
        </fieldset>
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold rounded py-2 px-4 transition-colors duration-200">
          Save
        </button>
      </form>
    </div>
  );
}

export default App;
