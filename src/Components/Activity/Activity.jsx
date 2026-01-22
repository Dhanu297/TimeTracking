import "./Activity.css"
let Activity = ({ title, current, previous, color,image,previousMessage })=> {
  return (
    <div className={`activity ${color}`}>
         <img src={image} alt="" className="activity-icon" />

      <div className="card-content">
        <div className="card-contentInner">
        <h3>{title}</h3>
        <h4>...</h4>
        </div>
        <p>{current}hrs</p>
        <span>{previousMessage} - {previous}hrs</span>
      </div>
    </div>
  );
}
export default  Activity