$(document).ready(function(){
 $('.carousel').carousel();
    
     $('.web-story-btn-sign').on('click' , function(){
        $('.web-p-hidden-sign').toggleClass('view-p-hidden-sign');

     });
      $('.uiux-story-btn-sign').on('click' , function(){
        $('.uiux-p-hidden-sign').toggleClass('view-p-hidden-sign');

     });
      $('.mobile-story-btn-sign').on('click' , function(){
        $('.mobile-p-hidden-sign').toggleClass('view-p-hidden-sign');

     });
      $('.graphic-story-btn-sign').on('click' , function(){
        $('.graphic-p-hidden-sign').toggleClass('view-p-hidden-sign');

     });

    //////////////////////////////////////////////////////////////////// Validation //////////////////////////////////////////////////////////////////////

    // Email validation
    $('form').on('submit' , function(e){
        
        if( $('.input-div1 input').val() === ""){
                $('.input-div1 input').css('border' , 'solid 1px red');
                $('.input-div1 span').text('Email is required');
                e.preventDefault();
        
            return;
        }
        
        else{
                 $('.input-div1 input').css('border' , 'solid 1px transparent');
                $('.input-div1 span').text('');

        }

       

       
    });

    // Password validation 
    $('form').on('submit' , function(e){
       
        if( $('.input-div2 input').val() === ""){
                $('.input-div2 input').css('border' , 'solid 1px red');
                $('.input-div2 span').text('Password is required');
                e.preventDefault();
            
            return;
        }
        else if( $('.input-div2 input').val().length!==9){
                 $('.input-div2 input').css('border' , 'solid 1px red');
                 $('.input-div2 span').text('Enter a valid password with 9 charecters');
                 e.preventDefault();
        }
        else{
                 $('.input-div2 input').css('border' , 'solid 1px transparent');
                $('.input-div2 span').text('');

        }

         
       
    });

    //toggle-eye

    const toggle=$('.check-toggle-icon');
    toggle.on('change' , function(){
        if($(this).is(':checked')){
            $('.password').prop('type' , 'text');
        }
         else{
            $('.password').prop('type' , 'password')
        }

    });
    

   
});