import React from "react";

const DataCard = () => {
  return (
    <div className="min-h-screen flex justify-center items-center">
    <div className="border p-4 rounded-lg shadow-lg w-80 m-8">
      <img
        src="https://media.istockphoto.com/id/2169452262/photo/a-baby-girl-is-smiling-at-home-on-a-white-bed-with-a-bow-on-her-head-a-happy-healthy-child-of.jpg?s=612x612&w=0&k=20&c=J8Q5t8TGQ-Uz_ZjKzj6tQUCjnFfB5sxop6RKxHdSO6c="
        alt=""
        className="w-full rounded-lg"
      />
      <h2 className="text-xl font-bold mt-4">Happy Children's Day</h2>
      <button className="bg-blue-400 text-white px-4 py-2 rounded mt-4 hover:bg-blue-700">
        Click here
      </button>
    </div>
    </div>
  );
};

export default DataCard;
