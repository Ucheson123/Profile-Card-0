import React, {useState, useEffect} from "react";

const daysOfWeek = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const ProfileCard=()=>{
    const [utc, setUtc] = useState(new Date().toUTCString());
    useEffect(()=>{
      const timer= setInterval(()=>{
        setUtc(new Date().toUTCString())
      },1000);
      return ()=>{clearInterval(timer)}
    },[])
    const today= new Date();
    const currentDay=daysOfWeek[today.getUTCDay()];
    console.log(currentDay);

    return (
      <div className="card-container">
        <h1 data-testid="slackUserName">Uche Esegbue</h1>
        <hr />
        <img data-testid="slackDisplayImage" src="./IMG/IMG_2382.JPG" alt="Profile picture" />
        <hr />
        <p data-testid="currentDayOfTheWeek">{currentDay}</p>
        <hr />
        <p data-testid="currentUTCTime">{utc}</p>
        <hr />
        <p data-testid="myTrack">Frontend</p>
      </div>
    );
}
export default ProfileCard;