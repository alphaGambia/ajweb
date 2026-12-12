window.onload= function(){
    var loginPageWrapper = '<div class="loginForm">';
        var divisionLiner = '<div class="lineDraweHover">';
           var welcomeHeading =  '<h3>'+ 'Sign into DataFOCUS Ltd' + '</h3>';
            
            var formCharacter = '<div class="loginDesign">' +
                '<input type="text" placeholder="User ID">'+
                '<input type="password" placeholder="Password">';
                formCharacter+= '</div>';
                var buttonField = '<div class="buttonFields">'+
                    '<input type="button" value="Login">';
                buttonField+='</div>';
       // divisionLiner+='</div>';
       
    var dataFocusDesign = '<div>' + '&copy, by DataFOCUS, 2026' +'</div>';

    divisionLiner+= welcomeHeading + formCharacter + buttonField;
    document.body.innerHTML = loginPageWrapper + divisionLiner;
}