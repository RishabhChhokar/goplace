const JourneyPlanner = () => {
  return (
    <div className="flex flex-col p-4 custom-gradient-bg rounded-[8px] justify-center gap-4">
      <p className="text-center text-[16px] text-white font-bold">
        Plan your next trip
      </p>
      <div className="flex sm:flex-row p-1 border border-white bg rounded-[6px] flex-col gap-4">
        <input
          className=" pl-[20px] py-[7px] focus:outline-white focus:outline-1 w-full text-[10px] text-white placeholder:text-white text-left"
          type="text"
          placeholder="From..."
        />
        <input
          className=" pl-[20px] py-[7px] focus:outline-white focus:outline-1 w-full text-[10px] text-white placeholder:text-white text-left"
          type="text"
          placeholder="To..."
        />
      </div>
    </div>
  );
};
export default JourneyPlanner;
