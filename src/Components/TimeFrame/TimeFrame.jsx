import "./TimeFrame.css"
const timeFrame = [{id:1, freaquency:'Daily'},
    { id:2, freaquency:'Weekly'}, { id:3, freaquency:'Monthly'}];

 function TimeFrame({ selectedTimeframe, setTimeframe }) {

  return (
    <div className="timeframe-selector">
        {timeFrame.map((item) => (
          <>
            <button
            key={item.id}
            className={selectedTimeframe === item.freaquency ? 'active' : ''}
            onClick={()=>setTimeframe(item.freaquency)}
          >
            {item.freaquency}
          </button>

         </>
        ))}
      </div>

  );
}
//export default 
export default TimeFrame;