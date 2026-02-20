import './../component/mystyle.css'

export const User = ({age}) => {
    const PanCard =true;
    const GmailId = true;
return (
  <div className="bg">
    {age > 18 ? <p>You can vote</p> : <p>you cant vote</p>}
    {PanCard && <p>pan, It's available</p>}
    {GmailId && <p>gmail,It's available</p>}
  </div>
);

}
