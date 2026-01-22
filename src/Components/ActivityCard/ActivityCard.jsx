  import Activity from "../Activity/Activity";
import imageWork from "../../images/icon-work.svg";
import imagePlay from "../../images/icon-play.svg";
import imagestudy from "../../images/icon-study.svg";
import imageExercise from "../../images/icon-exercise.svg";
import imageSocial from "../../images/icon-social.svg";
import imageSelfCare from "../../images/icon-self-care.svg";

 import  "./ActivityCard.css"
 const activityData = {
  Weekly: [
    { title: 'Work', current: 32, previous: 36, color: 'work',image:imageWork, previousMessage:"Last Week"},
    { title: 'Play', current: 10, previous: 8, color: 'play', image:imagePlay, previousMessage:"Last Week"},
    { title: 'Study', current: 4, previous: 7, color: 'study' , image:imagestudy, previousMessage:"Last Week"},
    { title: 'Exercise', current: 4, previous: 5, color: 'exercise' , image:imageExercise, previousMessage:"Last Week"},
    { title: 'Social', current: 5, previous: 10, color: 'social', image:imageSocial , previousMessage:"Last Week"},
    { title: 'Self Care', current: 2, previous: 2, color: 'selfcare', image:imageSelfCare , previousMessage:"Last Week"}
  ],

  Daily: [
    { title: 'Work', current: 6, previous: 2, color: 'work' ,image:imageWork, previousMessage:"YesterDay"},
    { title: 'Play', current: 8, previous: 4, color: 'play' , image:imagePlay, previousMessage:"YesterDay"},
    { title: 'Study', current: 4, previous: 12, color: 'study'  , image:imagestudy, previousMessage:"YesterDay"},
    { title: 'Exercise', current: 2, previous: 1.5, color: 'exercise', image:imageExercise, previousMessage:"YesterDay"},
    { title: 'Social', current: 5, previous: 9, color: 'social', image:imageSocial , previousMessage:"YesterDay"},
    { title: 'Self Care', current: 1, previous: 1, color: 'selfcare', image:imageSelfCare , previousMessage:"YesterDay"}
  ],

  Monthly: [
    { title: 'Work', current: 80, previous: 36, color: 'work' ,image:imageWork, previousMessage:"Last Month"},
    { title: 'Play', current: 50, previous: 80, color: 'play', image:imagePlay, previousMessage:"Last Month"},
    { title: 'Study', current: 40, previous: 70, color: 'study' , image:imagestudy, previousMessage:"Last Month"},
    { title: 'Exercise', current: 40, previous: 75, color: 'exercise' , image:imageExercise, previousMessage:"Last Month"},
    { title: 'Social', current: 50, previous: 60, color: 'social' , image:imageSocial , previousMessage:"Last Month"},
    { title: 'Self Care', current: 20, previous: 15, color: 'selfcare' , image:imageSelfCare, previousMessage:"Last Month" }
  ],
  // Add Daily and Monthly if needed
};
//const selectedTime="Daily"


function ActivityCard({timeframe})
{
    
    const activities = activityData[timeframe];
     return (
    <div className="dashboard1">
    
      <div className="activities">
        {
            activities.map((activity) => (
            <Activity key={activity.title}  title={activity.title} current={activity.current} previous={activity.previous}  color={activity.color} image={activity.image} previousMessage={activity.previousMessage} />
            ))
        }
      </div>
    </div>
     );
}

export default ActivityCard;