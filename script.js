$("#submit").click(function(){
    if($("#email").val()==='' && $("#password").val()==='' && $("#Fname").val()==='' && $("Mname").val()==='' && $("Lname").val()==='' && $("Age").val()==='')
    {
        alert('please fill the boxes correctly');
    } 
    else{
        alert('successfully process');
    }
})   
