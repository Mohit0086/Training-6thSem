export const Filter = () => {
 
    const users =[
     {id:1,name:"Raj",active:true,bloodgroup:"B+"},
     {id:2,name:"Amit",active:true,bloodgroup:"A+"},
     {id:3,name:"Ankit",active:true,bloodgroup:"B+"},
    ];
    
    const activeUser = users.filter(users=>users.bloodgroup === "B+");
  
 
     return (
     <div>
          <ul>
          {activeUser.map((user)=>{
              return <li key={user.id}>{user.name}</li>
          })}
          </ul>
     </div>
  )
}
