$(document).ready(function(){
        
   
     // First-name validation
    $('.form1').on('submit' , function(e){

        if( $('.first-name-div input').val()==="" ){
                $('.first-name-div input').css('border' , 'solid 1px red');
                 $('.form1 span').text('Please fill all fields');
                e.preventDefault();
        }
        else{
                $('.first-name-div input').css('border' , 'solid 1px transparent');
               
               
        }
        
    });

    //Last-name validation
    $('.form1').on('submit' , function(e){

        if( $('.last-name-div input').val()==="" ){
                $('.last-name-div input').css('border' , 'solid 1px red');
                $('.form1 span').text('Please fill all fields');
                e.preventDefault();
        }
        else{
                $('.last-name-div input').css('border' , 'solid 1px transparent');
               
        }
        
    });

    //Email validation
    $('.form1').on('submit' , function(e){
        
        if( $('.email-div input').val()==="" ){
                $('.email-div input').css('border' , 'solid 1px red');
                $('.form1 span').text('Please fill all fields');
                e.preventDefault();
        }
        else{
                $('.email-div input').css('border' , 'solid 1px transparent');
               
        }
        
    });

    //phone-number validation
    $('.form1').on('submit' , function(e){
         
        if( $('.number-div input').val()==="" ){
                $('.number-div input').css('border' , 'solid 1px red');
                $('.form1 span').text('Please fill all fields');
                e.preventDefault();
        }
        else{
                $('.number-div input').css('border' , 'solid 1px transparent');
               
        }
        
    });

    //subject validation
    $('.form1').on('submit' , function(e){
       
        if( $('.subject-div input').val()==="" ){
                $('.subject-div input').css('border' , 'solid 1px red');
                $('.form1 span').text('Please fill all fields');
                e.preventDefault();
        }
        else{
                $('.subject-div input').css('border' , 'solid 1px transparent');
               
        }
        
    });

    //textarea validation
    $('.form1').on('submit' , function(e){
        
        if( $('textarea').val()==="" ){
                $('textarea').css('border' , 'solid 1px red');
                $('.form1 span').text('Please fill in all fields');
                e.preventDefault();
        }
        else{
                $('textarea').css('border' , 'solid 1px transparent');
               
        }
        
    });
    
    $('.form1').on('submit' , function(e){
        if( $('input').val()!=="" &&  $('textarea').val()!=="" ){
        //      e.preventDefault();
            $('.send-btn').html('<p><i class="fa fa-check check-icon" aria-hidden="true"></i> Sent</p>');
        //     alert('Form Submitted');
             
        }
    });
    
   
});