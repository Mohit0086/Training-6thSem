let old  = 1234;
let current = 1234;
let newpass = 123;
let confirmpass = 123;

if(current == old)
{
    if(newpass!=old && confirmpass!=old)
    {
        if(newpass == confirmpass)
            {
                newpass = current;
                console.log("password has been changed");
            }
            else{
                console.log("new password and confirm password doesn't match");
            }
    }else{
        console.log("new password shouldn't be same as old  password");
    }
}else{
    console.log("current password is incorrect");
}